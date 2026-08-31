import { expect, test } from '@playwright/test';

/**
 * LE PARCOURS DU SOCLE.
 *
 * Ces trois tests ne vérifient aucune règle métier : ils vérifient que la chaîne
 * complète est branchée. C'est exactement ce qu'un test d'intégration de l'API
 * ne peut pas dire — il tourne sans interface, sans proxy et sans navigateur.
 *
 * Au démarrage d'un projet, on remplace l'écran d'accueil par le premier écran
 * réel : ces tests se réécrivent alors sur le parcours principal du projet. Ils
 * ne se suppriment pas — le jour où le proxy de développement casse, ce sont eux
 * qui le disent, et ils le disent en dix secondes.
 */

test("l'écran d'accueil montre une chaîne complète", async ({ page }) => {
  await page.goto('/');

  // L'écran de chargement ne doit pas rester : le magasin d'identité résout,
  // même sans session.
  await expect(page.getByRole('heading', { name: 'Le socle répond' })).toBeVisible();

  // L'API répond à travers le proxy de développement.
  await expect(page.getByText('joignable', { exact: true })).toBeVisible();

  // La base est branchée. « disabled » signifie DATABASE_URL absent : le socle
  // démarre quand même, et c'est précisément ce qu'il ne faut pas confondre avec
  // un socle sain.
  await expect(page.getByText('connected', { exact: true })).toBeVisible();
});

test('la sonde de santé répond, API et base', async ({ request }) => {
  const reponse = await request.get('/api/health');
  expect(reponse.ok()).toBeTruthy();

  const corps = await reponse.json();
  expect(corps.status).toBe('ok');
  expect(corps.db).toBe('connected');
});

test('une adresse inconnue mène à un écran qui le dit', async ({ page }) => {
  await page.goto('/une-adresse-qui-n-existe-pas');

  await expect(page.getByText("Cette page n'existe pas.")).toBeVisible();
  await expect(page.getByRole('link', { name: "Revenir à l'accueil" })).toBeVisible();
});

test("l'API refuse une identité absente", async ({ request }) => {
  const reponse = await request.get('/api/me');

  // 401, pas 500 ni 200 : l'absence d'identité est un cas prévu, pas une panne.
  expect(reponse.status()).toBe(401);
  const corps = await reponse.json();
  // Un refus s'explique : le message dit ce qui manque.
  expect(corps.error).toContain('Authentification');
});
