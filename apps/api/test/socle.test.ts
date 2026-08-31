import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { buildApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';

/**
 * Le test du socle : il éprouve la forme, pas le métier.
 *
 * Il vaut d'être gardé tel quel dans un projet dérivé — c'est lui qui détecte
 * qu'une garde a sauté, que la configuration ne se charge plus, ou que la base
 * n'est pas branchée.
 */
describe('socle', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      config: loadConfig({ ...process.env, ALLOW_DEBUG_AUTH: 'true', LOG_LEVEL: 'silent' }),
    });
  });

  afterAll(async () => {
    await app.close();
  });

  it('répond à la sonde de santé', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ status: 'ok', db: 'connected' });
  });

  it('répond à la sonde de disponibilité, base interrogée', async () => {
    // /ready n'est pas /health : elle INTERROGE la base au lieu de se contenter
    // de savoir qu'un pool existe. C'est elle que lit le healthcheck du
    // conteneur — et une sonde non éprouvée fait basculer un conteneur sain en
    // « unhealthy » sans que personne ne comprenne pourquoi.
    const res = await app.inject({ method: 'GET', url: '/api/ready' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ status: 'ready' });
  });

  it('refuse une identité absente', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/me' });
    expect(res.statusCode).toBe(401);
  });

  it('résout une identité connue, avec ses rôles', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/me',
      headers: { 'x-debug-user': 'direction@it-solutions.cloud' },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({
      email: 'direction@it-solutions.cloud',
      roles: expect.arrayContaining(['direction']),
    });
  });

  it('refuse un compte inconnu', async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/me',
      headers: { 'x-debug-user': 'inconnu@example.invalid' },
    });
    expect(res.statusCode).toBe(401);
  });
});

/**
 * Le socle SANS base.
 *
 * Sans DATABASE_URL, l'API démarre quand même et le dit — elle ne tombe pas au
 * premier appel. Ce comportement est utile (on peut lancer l'interface seule),
 * et c'est exactement pour ça qu'il est piégeux : un environnement mal
 * configuré ressemble alors à un environnement sain. Ces deux tests fixent la
 * différence, pour qu'elle reste lisible depuis l'extérieur.
 */
describe('socle sans base', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp({
      config: loadConfig({
        ...process.env,
        DATABASE_URL: undefined,
        LOG_LEVEL: 'silent',
      }),
    });
  });

  afterAll(async () => {
    await app.close();
  });

  it('annonce une base désactivée, sans échouer', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/health' });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ status: 'ok', db: 'disabled' });
  });

  it('se déclare dégradé, avec sa raison', async () => {
    const res = await app.inject({ method: 'GET', url: '/api/ready' });
    expect(res.statusCode).toBe(200);
    // « degraded » et non « ready » : un orchestrateur ne doit pas croire que
    // l'application est prête à recevoir du trafic.
    expect(res.json()).toMatchObject({ status: 'degraded' });
  });

  it("refuse toute identité, faute de pouvoir la résoudre", async () => {
    const res = await app.inject({
      method: 'GET',
      url: '/api/me',
      headers: { 'x-debug-user': 'direction@it-solutions.cloud' },
    });
    expect(res.statusCode).toBe(401);
  });
});
