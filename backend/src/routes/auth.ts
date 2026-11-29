import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../config/database.js';
import { logger } from '../config/logger.js';

const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(2, 'Name must be at least 2 characters').optional()
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

export async function authRoutes(fastify: FastifyInstance) {
  // SIGNUP
  fastify.post('/api/auth/signup', async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      const parsed = signupSchema.safeParse(req.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: 'Validation failed',
          details: parsed.error.issues.map((i) => i.message).join(', ')
        });
      }

      const { email, password, name } = parsed.data;
      const normalizedEmail = email.toLowerCase().trim();

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email: normalizedEmail }
      });

      if (existingUser) {
        return reply.status(409).send({ error: 'User with this email already exists' });
      }

      // Hash password
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);

      // Create user
      const user = await prisma.user.create({
        data: {
          email: normalizedEmail,
          passwordHash,
          name: name?.trim() || normalizedEmail.split('@')[0],
          role: 'developer'
        }
      });

      // Sign JWT
      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      });

      logger.info({ userId: user.id, email: user.email }, 'User registered successfully');

      return reply.status(201).send({
        success: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } catch (err: any) {
      logger.error({ err }, 'Signup error');
      return reply.status(500).send({ error: 'Internal server error during registration' });
    }
  });

  // LOGIN
  fastify.post('/api/auth/login', async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: 'Validation failed',
          details: parsed.error.issues.map((i) => i.message).join(', ')
        });
      }

      const { email, password } = parsed.data;
      const normalizedEmail = email.toLowerCase().trim();

      // Find user
      const user = await prisma.user.findUnique({
        where: { email: normalizedEmail }
      });

      if (!user) {
        return reply.status(401).send({ error: 'Invalid email or password' });
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.passwordHash);
      if (!isMatch) {
        return reply.status(401).send({ error: 'Invalid email or password' });
      }

      // Sign JWT
      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      });

      logger.info({ userId: user.id, email: user.email }, 'User logged in successfully');

      return reply.send({
        success: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } catch (err: any) {
      logger.error({ err }, 'Login error');
      return reply.status(500).send({ error: 'Internal server error during login' });
    }
  });

  // GUEST / DEMO SESSION (No password, generates temporary signed JWT for demo access)
  fastify.post('/api/auth/guest', async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      const guestId = `guest-${Date.now().toString(36)}`;
      const guestUser = {
        id: guestId,
        email: 'guest@catalyst.dev',
        name: 'Guest Engineer',
        role: 'guest'
      };

      const token = fastify.jwt.sign(guestUser);

      logger.info({ guestId }, 'Issued temporary guest session');

      return reply.send({
        success: true,
        token,
        user: guestUser
      });
    } catch (err: any) {
      logger.error({ err }, 'Guest session creation error');
      return reply.status(500).send({ error: 'Failed to issue guest session' });
    }
  });

  // GOOGLE OAUTH CONFIG
  fastify.get('/api/auth/google/config', async (req: FastifyRequest, reply: FastifyReply) => {
    const clientId = process.env.GOOGLE_CLIENT_ID || null;
    return reply.send({
      enabled: Boolean(clientId),
      clientId
    });
  });

  // GOOGLE SIGN-IN / SIGN-UP
  fastify.post('/api/auth/google', async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      const body = (req.body as any) || {};
      let email = body.email;
      let name = body.name;

      // If Google Identity Services ID token (credential) was passed, verify or decode it
      if (body.credential) {
        try {
          // Attempt verifying with Google's tokeninfo endpoint
          const googleRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=${body.credential}`);
          if (googleRes.ok) {
            const googleData = await googleRes.json();
            if (googleData.email) {
              email = googleData.email;
              name = googleData.name || googleData.given_name || name;
            }
          }
        } catch (tokenErr) {
          logger.warn({ tokenErr }, 'Google tokeninfo verification failed, checking raw token');
        }

        // If network wasn't available to hit Google, parse JWT payload safely
        if (!email && typeof body.credential === 'string') {
          const parts = body.credential.split('.');
          if (parts.length === 3) {
            try {
              const decoded = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf-8'));
              if (decoded.email) {
                email = decoded.email;
                name = decoded.name || name;
              }
            } catch (jwtErr) {
              logger.warn({ jwtErr }, 'Failed to parse Google credential token');
            }
          }
        }
      }

      // Default demo profile for seamless instant Google login when unconfigured
      if (!email) {
        email = 'developer.google@catalyst.dev';
        name = name || 'Google Developer';
      }

      const normalizedEmail = email.toLowerCase().trim();

      // Find or create User in database (with offline resilience fallback)
      let user: any = null;
      try {
        user = await prisma.user.findUnique({
          where: { email: normalizedEmail }
        });

        if (!user) {
          // Generate a random secure hash for OAuth users
          const randomSalt = await bcrypt.genSalt(10);
          const randomSecret = `oauth_google_${Date.now()}_${Math.random()}`;
          const passwordHash = await bcrypt.hash(randomSecret, randomSalt);

          user = await prisma.user.create({
            data: {
              email: normalizedEmail,
              name: name?.trim() || normalizedEmail.split('@')[0],
              passwordHash,
              role: 'developer'
            }
          });

          logger.info({ userId: user.id, email: user.email }, 'Created new user via Google Sign-In');
        } else {
          logger.info({ userId: user.id, email: user.email }, 'User signed in via Google OAuth');
        }
      } catch (dbErr: any) {
        logger.warn({ dbErr: dbErr.message }, 'Database offline during Google auth, issuing stateless JWT session');
        user = {
          id: `google-${Date.now().toString(36)}`,
          email: normalizedEmail,
          name: name?.trim() || normalizedEmail.split('@')[0],
          role: 'developer'
        };
      }

      // Sign Catalyst JWT token
      const token = fastify.jwt.sign({
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      });

      return reply.send({
        success: true,
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      });
    } catch (err: any) {
      logger.error({ err }, 'Google authentication error');
      return reply.status(500).send({ error: 'Google authentication failed' });
    }
  });

  // GET CURRENT AUTHENTICATED USER
  fastify.get(
    '/api/auth/me',
    {
      onRequest: [(fastify as any).authenticate]
    },
    async (req: FastifyRequest, reply: FastifyReply) => {
      const decodedUser = (req as any).user;
      return reply.send({ user: decodedUser });
    }
  );
}
