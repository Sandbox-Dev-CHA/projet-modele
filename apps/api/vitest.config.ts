import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
    /** Pose les comptes de test AVANT toute suite : une fixture ne dépend ni
     *  d'une migration, ni du jeu de démonstration. */
    globalSetup: ['./test/globalSetup.ts'],
    /**
     * Fichiers joués EN SÉRIE dès que des référentiels globaux entrent en jeu :
     * ce sont des tests d'intégration sur UNE base partagée, et un référentiel
     * ne peut pas être suffixé. Sérialiser coûte quelques secondes et supprime
     * toute une classe d'intermittences.
     */
    fileParallelism: false,

    /**
     * COUVERTURE — un garde-fou contre l'effondrement, pas un objectif.
     *
     * Ces seuils empêchent qu'un pan entier de l'API parte sans aucun test. Ils
     * ne disent rien de la pertinence des tests existants : viser un pourcentage
     * pour lui-même produit des tests qui appellent du code sans rien affirmer.
     *
     * Les seuils MONTENT avec le projet ; ils ne redescendent pas. Un seuil
     * abaissé pour faire passer une PR ne remonte jamais, et le garde-fou
     * disparaît sans que personne n'ait décidé de s'en passer.
     */
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'lcov'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts'],
      exclude: [
        // Point d'entrée : il écoute, il ne décide rien.
        'src/index.ts',
        // Déclarations de types, sans code exécutable.
        'src/**/*.d.ts',
      ],
      thresholds: {
        lines: 70,
        functions: 70,
        statements: 70,
        branches: 60,
        // Là où vivent les décisions : le SQL et les gardes de droits. Une
        // route non couverte est une garde qu'on n'a jamais essayé de forcer.
        'src/repos/**': { lines: 80, functions: 80, statements: 80, branches: 70 },
        'src/routes/**': { lines: 80, functions: 80, statements: 80, branches: 70 },
      },
    },
  },
});
