import { z } from 'zod';

/**
 * Configuration validée AU DÉMARRAGE.
 *
 * Un service mal configuré ne démarre pas, au lieu de tomber en plein usage sur
 * une valeur absente — et le message dit quel réglage manque.
 */
const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  HOST: z.string().default('0.0.0.0'),
  PORT: z.coerce.number().int().positive().default(3000),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info'),

  /** Connexion Postgres directe, sur le schéma de l'application. */
  DATABASE_URL: z.string().optional(),

  /** Base publique du front, pour les redirections après connexion. */
  APP_BASE_URL: z.string().url().default('http://localhost:5173'),
  /** Clé de signature des cookies de session (openssl rand -hex 32). */
  SESSION_SECRET: z.string().min(32).optional(),

  /**
   * Authentification de mise au point : autorise l'en-tête X-Debug-User.
   * NE JAMAIS activer en production — c'est une usurpation d'identité offerte.
   */
  ALLOW_DEBUG_AUTH: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),

  /** Origines autorisées, séparées par des virgules, ou * en développement. */
  CORS_ORIGINS: z.string().default('*'),
});

export type AppConfig = z.infer<typeof schema>;

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((i) => `  - ${i.path.join('.')} : ${i.message}`)
      .join('\n');
    throw new Error(`Configuration invalide :\n${details}`);
  }
  return parsed.data;
}
