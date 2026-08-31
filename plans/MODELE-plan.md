# Plan d'implémentation — « US-NNN : intitulé »

<!--
  TRAME — copier en plans/US-NNN-plan.md, remplir, puis nettoyer.
  Deux écrans maximum. Au-delà, la story est trop grosse : la découper.
-->

| | |
|---|---|
| **Story** | [`US-NNN`](../backlog/backlog.md) |
| **Exigences** | `« EF-01, ENF-21 »` |
| **Estimation** | `« 3 points »` |
| **Dépend de** | `« US-NNN livrée »` |
| **Auteur / date** | `« Nom »` — `« JJ/MM/AAAA »` |

---

## 1. Approche

`« En trois à cinq phrases : ce qu'on fait, et surtout ce qu'on a écarté. Le
"écarté" est la moitié utile — c'est ce qui évite qu'on rejoue l'arbitrage dans
six mois. »`

---

## 2. Impact sur la base

| | |
|---|---|
| **Migration nécessaire ?** | `« oui / non »` |
| **Fichier** | `« NNNN_intitule.sql »` |
| **Miroir local** | `db/local/NN_NNNN_intitule.sql` |

`« Tables et colonnes touchées. Contraintes, index, déclencheurs. »`

**Ce qui doit être vrai partout** — donc en base, pas dans le code :

| Règle | Comment elle est tenue |
|---|---|
| `« … »` | `« contrainte CHECK / clé étrangère / déclencheur »` |

> Rappels : la source de vérité du schéma est `ITS-53/Azure-Infra`. Une migration
> porte **sa décision et sa raison** en en-tête, en français, avant la moindre
> ligne de SQL, et elle est idempotente. Une migration qui n'existe que dans le
> dépôt applicatif n'existe pas.

**Sans migration**, écrire pourquoi : `« … »`

---

## 3. Contrat d'API

| Méthode | Chemin | Rôle requis | Corps attendu | Réponse | Codes d'erreur |
|---|---|---|---|---|---|
| `« GET »` | `« /api/… »` | `« … »` | — | `« … »` | `« 403, 404 »` |
| `« POST »` | `« /api/… »` | `« … »` | `« … »` | `« … »` | `« 400, 403, 409 »` |

**Messages de refus** — chacun dit ce qui bloque **et** ce qu'il faut corriger :

| Code | Situation | Message |
|---|---|---|
| `« 409 »` | `« … »` | `« … »` |

---

## 4. Découpage

### `packages/shared`

`« Types, DTO, et les RÈGLES DE DROIT — écrites ici une seule fois, appelées par
l'API et par l'interface. Une règle recopiée dans un écran diverge du serveur, et
l'écart se découvre en recette. »`

### `apps/api`

| Fichier | Ce qu'on y fait |
|---|---|
| `src/repos/« … »` | `« Tout le SQL. Et nulle part ailleurs. »` |
| `src/routes/« … »` | `« Valider (zod), garder (droits), appeler, répondre. »` |
| `src/lib/« … »` | `« Métier transverse, s'il y en a. »` |

### `apps/web`

| Fichier | Ce qu'on y fait |
|---|---|
| `src/pages/« … »` | `« Un écran = un fichier. »` |
| `src/stores/« … »` | `« Mise à jour EN PLACE après mutation — pas de retour à l'écran de chargement. »` |
| `src/components/« … »` | `« … »` |

---

## 5. Sécurité et données personnelles

| Question | Réponse |
|---|---|
| Quels rôles ouvrent cette fonction ? | `« … »` |
| Le refus est-il testé ? | `« oui — nom du test »` |
| Des données personnelles nouvelles ? | `« non / lesquelles »` |
| Le registre des traitements change-t-il ? | `« non / oui — ligne … »` |
| Une donnée est-elle journalisée ? | `« … »` |

---

## 6. Tâches

<!-- COMMENT REMPLIR
  Séquencées. Chacune tient dans une journée. Une tâche qui n'y tient pas cache
  une inconnue : la nommer plutôt que l'estimer.
-->

| # | Tâche | Où | Durée | Dépend de |
|---|---|---|---|---|
| 1 | `« … »` | `« shared »` | `« … »` | — |
| 2 | | `« api »` | | `« 1 »` |
| 3 | | `« web »` | | `« 2 »` |

---

## 7. Tests

<!-- COMMENT REMPLIR
  Une ligne par critère d'acceptation de la story. Si un critère n'a pas de test,
  soit le critère est mal écrit, soit on s'apprête à livrer sans le vérifier.
-->

| Critère de la story | Test | Niveau | Fichier |
|---|---|---|---|
| `« Scénario : le cas nominal »` | `« … »` | `« intégration API »` | `« apps/api/test/… »` |
| `« Scénario : le refus »` | `« … »` | `« intégration API »` | `« … »` |
| `« Scénario : le droit »` | `« … »` | `« intégration API »` | `« … »` |
| `« … »` | `« … »` | `« bout en bout »` | `« apps/web/e2e/… »` |

**Fixtures** — posées par la suite elle-même, suffixées pour l'isolation, sans
dépendre ni d'une migration ni du jeu de démonstration :

`« … »`

---

## 8. Definition of Done

Reprend [`qualite/definition-of-done.md`](../qualite/definition-of-done.md), plus
ce qui est propre à cette story :

| Point | Fait ? |
|---|:--:|
| Tous les critères d'acceptation passent | `« ☐ »` |
| Le refus est testé autant que la réussite | `« ☐ »` |
| Migration recopiée dans `db/local/` **et** poussée côté `Azure-Infra` | `« ☐ »` |
| `npm run typecheck && npm test` au vert | `« ☐ »` |
| Cas de tests ajoutés au [cahier de recette](../qualite/cas-de-tests.md) | `« ☐ »` |
| Matrice de [traçabilité](../cadrage/tracabilite.md) mise à jour | `« ☐ »` |
| `« Propre à cette story : … »` | `« ☐ »` |
