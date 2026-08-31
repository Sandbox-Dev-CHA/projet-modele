import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

/**
 * ACCESSIBILITÉ AUTOMATISÉE.
 *
 * Ce qu'axe attrape : contrastes, libellés manquants, structure de titres,
 * rôles ARIA incohérents. C'est environ un tiers des défauts réels — le reste
 * (ordre de tabulation, piège au focus, intitulé qui ne veut rien dire hors
 * contexte) ne se voit qu'au clavier, par un humain.
 *
 * L'intérêt de la passe automatique n'est donc pas de garantir l'accessibilité :
 * c'est d'éviter que la passe manuelle soit noyée sous des erreurs triviales.
 *
 * Les DEUX thèmes sont vérifiés. Une couleur nouvelle n'existe très souvent que
 * dans l'un des deux, et c'est toujours dans l'autre qu'on s'en aperçoit — en
 * production.
 */

/** Écrans à contrôler. À compléter au fil des écrans du projet. */
const ECRANS = [
  { nom: 'accueil', chemin: '/' },
  { nom: 'introuvable', chemin: '/une-adresse-qui-n-existe-pas' },
];

for (const ecran of ECRANS) {
  for (const theme of ['light', 'dark'] as const) {
    test(`${ecran.nom} — aucune violation d'accessibilité (thème ${theme})`, async ({ page }) => {
      await page.goto(ecran.chemin);

      /*
       * Le thème sombre est piloté par la CLASSE `dark` sur <html>
       * (`darkMode: 'class'` dans la configuration Tailwind), pas par la
       * préférence système. Se contenter d'`emulateMedia` ferait passer deux
       * fois le thème clair — un test vert qui ne vérifie rien, ce qui est pire
       * qu'un test absent.
       */
      await page.evaluate((sombre) => {
        document.documentElement.classList.toggle('dark', sombre);
      }, theme === 'dark');

      const resultats = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      // On bloque sur serious et critical seulement. Les niveaux minor et
      // moderate remontent beaucoup de bruit sur un design system tiers, et un
      // seuil qu'on désactive au bout de trois semaines ne protège rien.
      const bloquantes = resultats.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical',
      );

      // Le message d'échec doit dire QUOI corriger et OÙ : sans cela, on relance
      // le test en local pour comprendre, et on finit par ne plus le lire.
      const detail = bloquantes
        .map((v) => `  - [${v.impact}] ${v.id} : ${v.help}\n    ${v.nodes.map((n) => n.target.join(' ')).join('\n    ')}`)
        .join('\n');

      expect(bloquantes, `Violations bloquantes :\n${detail}`).toHaveLength(0);
    });
  }
}
