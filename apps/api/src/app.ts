import Fastify, { type FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import cookie from '@fastify/cookie';
import sensible from '@fastify/sensible';
import { ZodError } from 'zod';
import { loadConfig, type AppConfig } from './config.js';
import dbPlugin from './plugins/db.js';
import authPlugin from './plugins/auth.js';
import healthRoutes from './routes/health.js';
import meRoutes from './routes/me.js';

declare module 'fastify' {
  interface FastifyInstance {
    config: AppConfig;
  }
}

export interface BuildOptions {
  config?: AppConfig;
}

/** Construit l'instance Fastify SANS l'écouter — réutilisable en test. */
export async function buildApp(opts: BuildOptions = {}): Promise<FastifyInstance> {
  const config = opts.config ?? loadConfig();

  const app = Fastify({
    logger: { level: config.LOG_LEVEL },
    // L'API est derrière nginx : sans cela, l'IP client serait celle du proxy.
    trustProxy: true,
  });

  app.decorate('config', config);

  await app.register(sensible);
  await app.register(cookie, { secret: config.SESSION_SECRET });
  await app.register(cors, {
    origin: config.CORS_ORIGINS === '*' ? true : config.CORS_ORIGINS.split(','),
    credentials: true,
  });

  await app.register(dbPlugin);
  await app.register(authPlugin);

  /**
   * Un refus s'explique. Une erreur de validation rend les champs fautifs, et
   * non un « requête invalide » que l'utilisateur ne peut pas corriger.
   */
  app.setErrorHandler((err, _req, reply) => {
    if (err instanceof ZodError) {
      return reply.code(400).send({
        error: 'Données invalides.',
        details: err.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
      });
    }
    // Après la branche zod, TypeScript ne sait plus rien de `err` : on ne lit
    // donc que ce qu'on est prêt à trouver absent.
    const e = err as { statusCode?: number; message?: string };
    if (e.statusCode && e.statusCode < 500) {
      return reply.code(e.statusCode).send({ error: e.message ?? 'Requête refusée.' });
    }
    app.log.error(err);
    return reply.code(500).send({ error: 'Erreur interne.' });
  });

  // Toutes les routes vivent sous /api : c'est ce que nginx proxifie.
  await app.register(
    async (api) => {
      await api.register(healthRoutes);
      await api.register(meRoutes);
    },
    { prefix: '/api' },
  );

  return app;
}
