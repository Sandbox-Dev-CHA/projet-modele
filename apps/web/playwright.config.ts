import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

/**
 * Tests de BOUT EN BOUT.
 *
 * Ils vérifient le CÂBLAGE — interface, proxy, API, base — c'est-à-dire
 * précisément ce qu'aucun test d'intégration ne voit. Ils ne remplacent pas les
 * tests d'intégration de l'API : ils sont trop lents pour couvrir les cas
 * limites, et un échec y est plus long à diagnostiquer.
 *
 * Règle de sélection : ce qui traverse plus d'une couche va ici ; le reste va
 * dans apps/api/test/.
 *
 * Playwright démarre lui-même les deux serveurs, depuis la RACINE du dépôt. Un
 * test qui exige qu'on ait pensé à lancer l'API avant échoue un jour sur deux,
 * et finit par ne plus être lancé du tout.
 */
const RACINE = fileURLToPath(new URL('../..', import.meta.url));

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',

  use: {
    baseURL: 'http://localhost:5173',
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    // Capture et trace seulement en cas d'échec : conservées systématiquement,
    // elles remplissent l'espace et plus personne ne les regarde.
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'off',
  },

  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],

  webServer: [
    {
      command: 'npm run dev:api',
      cwd: RACINE,
      url: 'http://localhost:3100/api/health',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
      env: {
        PORT: '3100',
        NODE_ENV: 'test',
        LOG_LEVEL: 'warn',
        /**
         * L'en-tête de mise au point permet de jouer un parcours identifié sans
         * avoir branché le SSO. La configuration la refuse en production : c'est
         * une usurpation d'identité offerte.
         */
        ALLOW_DEBUG_AUTH: 'true',
      },
    },
    {
      command: 'npm run dev:web',
      cwd: RACINE,
      url: 'http://localhost:5173',
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
