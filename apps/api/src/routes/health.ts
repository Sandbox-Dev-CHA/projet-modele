import type { FastifyPluginAsync } from 'fastify';
import type { HealthDTO } from '@its/shared';

/**
 * Sondes de santé — interrogées par le healthcheck du conteneur et la CI.
 *
 * Elles doivent rester LÉGÈRES : la sonde tourne toutes les 30 secondes, et une
 * sonde qui démarre un processus complet fait passer le conteneur « unhealthy »
 * sur une VM chargée alors que l'API répond parfaitement.
 */
const health: FastifyPluginAsync = async (app) => {
  app.get('/health', async (): Promise<HealthDTO> => ({
    status: 'ok',
    service: 'projet-modele-api',
    db: app.db ? 'connected' : 'disabled',
    time: new Date().toISOString(),
  }));

  app.get('/ready', async (_req, reply) => {
    if (!app.db) return reply.code(200).send({ status: 'degraded', reason: 'db disabled' });
    try {
      await app.db.query('select 1');
      return { status: 'ready' };
    } catch {
      return reply.code(503).send({ status: 'unavailable' });
    }
  });
};

export default health;
