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
