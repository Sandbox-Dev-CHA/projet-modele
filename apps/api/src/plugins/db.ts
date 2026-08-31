import fp from 'fastify-plugin';
import pg from 'pg';
import type { AppConfig } from '../config.js';

const { Pool, types } = pg;

// Les colonnes DATE (OID 1082) restent des chaînes 'AAAA-MM-JJ'. Les convertir
// en Date JS décalerait le jour selon le fuseau — un 1er du mois devient un 31.
types.setTypeParser(1082, (value) => value);

/**
 * NUMERIC (OID 1700) → nombre.
 *
 * node-postgres rend les numeric en CHAÎNE par défaut, pour ne pas perdre la
 * précision arbitraire de Postgres. Sans cette conversion, l'addition concatène
 * ('100' + '50' = '10050') et la comparaison est lexicographique ('9' > '100').
 * Tout calcul de montant repose sur ces deux opérations.
 */
types.setTypeParser(1700, (value) => (value === null ? null : Number(value)));

export type DbPool = pg.Pool;

declare module 'fastify' {
  interface FastifyInstance {
    /** Pool Postgres. Null si DATABASE_URL est absent. */
    db: DbPool | null;
  }
}

/**
 * Connexion Postgres directe. L'API est un backend DE CONFIANCE : elle se
 * connecte avec un rôle privilégié et porte elle-même l'autorisation métier.
 * C'est pourquoi une garde oubliée sur une route est une faille, pas une gêne.
 */
export default fp(async (app) => {
  const config = app.config as AppConfig;

  if (!config.DATABASE_URL) {
    app.log.warn('DATABASE_URL absent : pool Postgres désactivé.');
    app.decorate('db', null);
    return;
  }

  const pool = new Pool({
    connectionString: config.DATABASE_URL,
    /*
     * search_path posé À LA CONNEXION, par les options du protocole, et non par
     * un `set` envoyé depuis un écouteur `connect` : cet écouteur se déclenche
     * pendant que le client exécute déjà une requête — node-postgres le
     * déprécie, et la course qui en résulte laisserait passer les premières
     * requêtes avec le mauvais chemin de recherche.
     */
    options: '-c search_path=projet_modele,public',
  });

  app.decorate('db', pool);
  app.addHook('onClose', async () => {
    await pool.end();
  });
});
