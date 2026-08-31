import fp from 'fastify-plugin';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { isRole, type Identity, type Role } from '@its/shared';
import type { AppConfig } from '../config.js';

declare module 'fastify' {
  interface FastifyRequest {
    /** Identité authentifiée, disponible après le hook `authenticate`. */
    identity: Identity | null;
  }
  interface FastifyInstance {
    /** preHandler : exige une identité valide, sinon 401. */
    authenticate: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
    /** Fabrique un preHandler exigeant au moins un des rôles, sinon 403. */
    requireRole: (...roles: Role[]) => (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

interface AppUserRow {
  id: string;
  email: string;
  display_name: string | null;
  roles: unknown;
  active: boolean;
  job_function_code: string | null;
}

/**
 * RÉSOLUTION DE L'IDENTITÉ.
 *
 *  1. le cookie de session, posé après le SSO — à brancher au démarrage du
 *     projet (inscription d'application, route de rappel, pose du cookie) ;
 *  2. en développement et en recette seulement, l'en-tête X-Debug-User.
 *
 * Les RÔLES ne viennent jamais du jeton : ils sont lus en base, sur le compte.
 * Un jeton dit qui l'on est, pas ce que l'on a le droit de faire.
 */
export default fp(async (app) => {
  const config = app.config as AppConfig;

  const SELECT = `select u.id, u.email, u.display_name, u.roles, u.active,
                         f.code as job_function_code
                    from app_user u
                    left join job_function f on f.id = u.job_function_id`;

  function toIdentity(row: AppUserRow): Identity | null {
    // Un compte désactivé n'a pas d'identité : il ne se voit pas refuser un
    // droit, il n'entre pas du tout.
    if (!row.active) return null;
    const roles = Array.isArray(row.roles) ? (row.roles as unknown[]).filter(isRole) : [];
    return {
      userId: row.id,
      email: row.email,
      displayName: row.display_name || row.email,
      roles,
      jobFunctionCode: row.job_function_code,
    };
  }

  async function resolve(req: FastifyRequest): Promise<Identity | null> {
    if (!app.db) return null;

    const debugUser = config.ALLOW_DEBUG_AUTH ? req.headers['x-debug-user'] : undefined;
    if (typeof debugUser === 'string' && debugUser) {
      const { rows } = await app.db.query<AppUserRow>(`${SELECT} where u.email = $1`, [debugUser]);
      return rows[0] ? toIdentity(rows[0]) : null;
    }

    // À BRANCHER : lecture du cookie de session posé après le SSO, puis
    // résolution du compte par son adresse. Tant que ce n'est pas fait, seule
    // l'authentification de mise au point fonctionne — et elle est refusée en
    // production par la configuration.
    return null;
  }

  app.decorateRequest('identity', null);

  app.decorate('authenticate', async (req: FastifyRequest, reply: FastifyReply) => {
    req.identity = await resolve(req);
    if (!req.identity) return reply.code(401).send({ error: 'Authentification requise.' });
  });

  app.decorate(
    'requireRole',
    (...roles: Role[]) =>
      async (req: FastifyRequest, reply: FastifyReply) => {
        req.identity = req.identity ?? (await resolve(req));
        if (!req.identity) return reply.code(401).send({ error: 'Authentification requise.' });
        if (!req.identity.roles.some((r) => roles.includes(r))) {
          // Le refus dit ce qui manque : « accès refusé » n'aide personne.
          return reply.code(403).send({
            error: `Action réservée aux rôles : ${roles.join(', ')}.`,
          });
        }
      },
  );
});
