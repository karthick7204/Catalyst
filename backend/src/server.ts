import Fastify, { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import fastifyJwt from '@fastify/jwt';
import { logger } from './config/logger.js';
import { config } from './config/env.js';
import { handleLinearWebhook } from './webhooks/linearWebhook.js';
import { approvalRoutes } from './routes/approvals.js';
import { jobRoutes } from './routes/jobs.js';
import { dashboardRoutes } from './routes/dashboard.js';
import { authRoutes } from './routes/auth.js';

export function createServer(): FastifyInstance {
  const fastify = Fastify({
    logger: false // handled by pino logger
  });

  fastify.register(cors, {
    origin: true
  });

  fastify.register(sensible);

  // Register JWT authentication
  fastify.register(fastifyJwt, {
    secret: config.JWT_SECRET
  });

  // Authentication decorator for protected routes
  fastify.decorate('authenticate', async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch (err: any) {
      return reply.status(401).send({ error: 'Unauthorized', message: 'Valid JWT token required' });
    }
  });

  // Capture raw body for webhook HMAC validation
  fastify.addContentTypeParser(
    'application/json',
    { parseAs: 'string' },
    (req, body, done) => {
      try {
        (req as any).rawBody = body;
        const json = JSON.parse(body as string);
        done(null, json);
      } catch (err: any) {
        done(err, undefined);
      }
    }
  );

  // Health check
  fastify.get('/health', async () => {
    return { status: 'healthy', timestamp: new Date().toISOString() };
  });

  // Linear Webhook Endpoint
  fastify.post('/webhooks/linear', handleLinearWebhook);

  // Authentication routes
  fastify.register(authRoutes);

  // Approval routes
  fastify.register(approvalRoutes);

  // Jobs monitoring routes
  fastify.register(jobRoutes);

  return fastify;
}

