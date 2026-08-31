import { Client } from 'pg';

/**
 * COMPTES DE TEST — garantis présents ET ACTIFS avant toute suite.
 *
 * Les tests d'intégration s'authentifient par l'en-tête de mise au point, et le
 * greffon d'authentification refuse un compte inactif (401). Or un jeu de
 * démonstration désactive délibérément les comptes hors casting : sans ces
 * fixtures, rejouer la démo en local mettrait toute la suite par terre, avec
 * des 401 là où l'on attend des 403.
 *
 * Une fixture ne doit dépendre ni d'une migration, ni d'un jeu de données.
 * Idempotente, et sans effet sur les rôles déjà attribués.
 */
const FIXTURES = [
  { email: 'direction@it-solutions.cloud', displayName: 'Direction (test)', roles: ['direction', 'membre'] },
  { email: 'membre@it-solutions.cloud', displayName: 'Membre (test)', roles: ['membre'] },
];

export default async function setup(): Promise<void> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    // Sans base, les suites qui en dépendent doivent échouer clairement plutôt
    // que d'être silencieusement sautées.
    throw new Error('DATABASE_URL requis pour la suite de tests (base réelle).');
  }

  const client = new Client({ connectionString: url });
  await client.connect();
  await client.query('set search_path to projet_modele, public');

  for (const f of FIXTURES) {
    await client.query(
      `insert into app_user (email, display_name, roles, active)
            values ($1, $2, $3, true)
       on conflict (email) do update set active = true, display_name = excluded.display_name`,
      [f.email, f.displayName, f.roles],
    );
  }

  await client.end();
}
