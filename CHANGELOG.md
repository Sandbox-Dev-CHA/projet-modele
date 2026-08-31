# Journal du modèle

Les évolutions de `ITS-53/Projet-Modele`. Un projet dérivé lit ce fichier pour
savoir ce qu'il gagnerait à reporter — voir
[`docs/EVOLUTION-DU-MODELE.md`](docs/EVOLUTION-DU-MODELE.md).

Format : `MAJEUR.MINEUR.CORRECTIF`. **Majeur** = une convention change de sens.
**Mineur** = un document ou un outil s'ajoute. **Correctif** = précision.

---

## 1.1.0 — 2026-08-31

Le socle documentaire complet : le modèle portait le code et les conventions, il
porte désormais aussi tout l'amont et toute la preuve.

### Ajouté

**Cadrage** — `cadrage/`
- `README.md` : le parcours d'un projet, en deux niveaux (allégé / complet), avec
  le tableau des 18 livrables et leur enchaînement
- `cahier-des-charges.md` : trame en 9 sections, alignée sur ce qu'attend
  `/analyser-cdc`, plus un volet contractuel pour les prestations facturées
- `exigences-fonctionnelles.md` : exigences numérotées, règles de gestion,
  cycles de vie, cas de refus
- `exigences-non-fonctionnelles.md` : performance, disponibilité, sécurité,
  données personnelles, accessibilité — **valeurs chiffrées obligatoires**
- `risques.md` : registre coté, avec le catalogue des risques récurrents du groupe
- `tracabilite.md` : matrice exigence → story → test, et ses quatre alertes

**Backlog** — `backlog/`
- `README.md` : ce qu'est une bonne story, les stories habilitantes, l'estimation
  en points
- `backlog.md` : trame epics / user stories / critères Gherkin / MoSCoW

**Plans** — `plans/`
- `README.md` et `MODELE-plan.md` : le plan d'implémentation d'une story

**Qualité** — `qualite/`
- `README.md` : les quatre niveaux de test et ce que chacun attrape
- `strategie-de-test.md` : dont la section « ce qu'on ne teste pas, et pourquoi »
- `cas-de-tests.md` : catalogue rejouable, plus les cas récurrents de tout projet
- `cahier-de-recette.md` : campagne, règle de sortie et procès-verbal
- `definition-of-done.md` : DoR et DoD du groupe

**Conformité** — `conformite/`
- `README.md`, `registre-des-traitements.md` (art. 30), `grille-aipd.md`,
  `checklist-securite.md`, `reversibilite.md`

**Pilotage** — `pilotage/`
- `plan-actions.md` : le mode d'emploi de **Project-Management** dans un projet
  de développement — répartition avec GitHub, cycle complet, pièges de prise en
  main
- `comite-de-pilotage.md`, `journal-des-decisions.md`

**Documentation technique**
- `docs/STACK.md` : la stack **figée**, les règles d'architecture, le catalogue
  de bibliothèques, ce qui n'est pas dans le socle, et la procédure de dérogation
- `docs/EVOLUTION-DU-MODELE.md` : versionnage et report dans les projets dérivés

**Outillage**
- `.claude/agents/` et `.claude/commands/` : les 12 agents et 13 commandes de
  cadrage sont désormais **dans le dépôt**, donc versionnés et disponibles pour
  toute l'équipe
- `outils/convertir-docx.ps1` : la conversion `.docx → .md`, appelée par les
  commandes en chemin relatif au dépôt

**Tests**
- Playwright : parcours de bout en bout du socle (`apps/web/e2e/socle.spec.ts`)
- Accessibilité automatisée par axe-core (`apps/web/e2e/accessibilite.spec.ts`)
- Couverture vitest avec **seuils bloquants** sur l'API
- Les trois s'exécutent en intégration continue

### Modifié

- `README.md` : présentation des nouveaux dossiers et du parcours
- `CLAUDE.md` : renvois vers la stack, le parcours et le plan d'actions
- `docs/CHARTE-DOCUMENTAIRE.md` : les cinq documents deviennent la carte complète
- `outils/initialiser.mjs` : inscrit la version du modèle dans le projet dérivé
- `.gitignore` : sorties Playwright et rapports de couverture

---

## 1.0.0 — 2026-08-28

Version initiale.

- Socle applicatif Vue 3 + Fastify + Postgres, conteneurisé, avec sa CI et ses
  deux environnements
- Conventions de développement (`CLAUDE.md`)
- Charte documentaire et cinq documents projet
- Trames Word chartées et fabrique `outils/docx-charte/`
- `outils/initialiser.mjs`
