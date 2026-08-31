# Definition of Ready / Definition of Done

Les deux portes d'une story : celle par laquelle elle entre dans un sprint, et
celle par laquelle elle en sort.

Ces listes sont **du groupe**. Un projet peut y ajouter des lignes ; il n'en
retire aucune sans l'écrire dans la section « écarts assumés » du `CLAUDE.md`,
avec sa raison.

---

## Definition of Ready — une story peut entrer dans un sprint

| # | Condition | Pourquoi |
|---|---|---|
| 1 | Elle cite l'**exigence** qu'elle réalise | Sinon elle est orpheline, et personne ne saura pourquoi on l'a faite |
| 2 | Elle a des **critères d'acceptation** en Gherkin | Sans eux, on ne pourra pas la déclarer finie |
| 3 | Au moins un critère décrit un **refus** | Une story qui ne décrit que le chemin heureux produit une fonction jamais essayée de travers |
| 4 | Les **droits** sont posés : qui peut, qui ne peut pas | C'est une décision métier, pas un détail d'implémentation |
| 5 | Les **dépendances** sont identifiées et livrées, ou planifiées avant | Une story bloquée en cours de sprint immobilise sa place |
| 6 | Elle est **estimée**, à 8 points ou moins | À 13, elle cache deux stories et une inconnue |
| 7 | Aucune **question ouverte bloquante** ne subsiste | Une question ouverte en sprint se résout par une supposition |
| 8 | Un **plan d'implémentation** existe, ou l'exemption est écrite | Les trois questions coûteuses se posent avant le premier fichier |

**Une story qui n'est pas Ready n'entre pas dans le sprint.** La tentation est de
la prendre quand même « en attendant la réponse » : elle occupe alors une place,
avance à moitié, et finit reportée avec le travail déjà fait à moitié perdu.

---

## Definition of Done — une story peut être déclarée finie

### Le code

| # | Condition |
|---|---|
| 1 | Tous les critères d'acceptation passent |
| 2 | Le **refus est testé** autant que la réussite |
| 3 | Les tests d'intégration tournent sur une **vraie base** |
| 4 | `npm run typecheck && npm test` au vert |
| 5 | Les seuils de couverture sont tenus |
| 6 | Les tests de bout en bout du parcours principal passent |
| 7 | Aucune violation d'accessibilité *serious* ou *critical* sur les écrans touchés |
| 8 | Aucune règle de droit recopiée hors de `packages/shared` |
| 9 | Aucun SQL hors de `src/repos/` |
| 10 | Les commentaires disent **pourquoi**, pas ce que le code fait déjà |

### La base

| # | Condition |
|---|---|
| 11 | La migration porte **sa décision et sa raison** en en-tête, en français |
| 12 | Elle est **idempotente** et gardée par un contrôle de schéma |
| 13 | Elle est recopiée dans `db/local/` avec son préfixe d'ordre |
| 14 | Elle est **poussée côté `ITS-53/Azure-Infra`** — sinon elle n'existe pas |
| 15 | `down -v && up` repart d'une base vierge sans erreur |

### L'interface

| # | Condition |
|---|---|
| 16 | Mise à jour **en place** après mutation — pas de retour à l'écran de chargement |
| 17 | Toute couleur nouvelle existe dans les **deux** thèmes |
| 18 | Composants `Alt*` du design system, pas de réimplémentation locale |
| 19 | Tout refus affiche un message disant ce qui bloque **et** ce qu'il faut corriger |

### La trace

| # | Condition |
|---|---|
| 20 | Les cas de tests sont ajoutés au [catalogue](cas-de-tests.md) |
| 21 | La [matrice de traçabilité](../cadrage/tracabilite.md) est à jour |
| 22 | Le `CLAUDE.md` est complété si un **piège** a été rencontré |
| 23 | La documentation touchée est corrigée, ou signalée comme dépassée |
| 24 | Un arbitrage structurant est écrit **là où il s'applique** — en-tête de migration, commentaire, ou [journal des décisions](../pilotage/journal-des-decisions.md) |

### La livraison

| # | Condition |
|---|---|
| 25 | Branche nommée d'après le **sujet**, en français |
| 26 | Titre de PR disant ce que **l'utilisateur gagne**, pas le nom technique de ce qu'on a ajouté |
| 27 | PR relue par quelqu'un d'autre |
| 28 | CI au vert |

---

## Ce que « fini » ne veut pas dire

**Fini ne veut pas dire recetté.** Une story *Done* a été vérifiée par l'équipe,
pas par le métier. Le passage de *Done* à *recetté* se fait en campagne, sur
STAGING, et n'appartient pas au développeur.

**Fini ne veut pas dire en production.** Deux VM indépendantes : une migration
appliquée en recette n'est pas appliquée en production. C'est deux gestes, à deux
moments.

**Une story à 95 % n'est pas finie.** Elle ne se compte pas dans la vélocité —
sinon la vélocité mesure l'effort fourni, plus le travail livré, et cesse de
servir à prévoir quoi que ce soit.
