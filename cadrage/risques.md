# Registre des risques — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Un registre des risques écrit une fois au cadrage et jamais rouvert ne sert à
  rien : il décrit les peurs du jour 1, pas celles du jour 60. Celui-ci se relit
  À CHAQUE COMITÉ DE PILOTAGE — c'est sa seule raison d'exister.

  Un risque qui se réalise cesse d'être un risque : il devient un problème, et
  passe dans le plan d'actions avec un responsable et une échéance.

  Supprimer ce commentaire une fois le document rempli.
-->

Relu à chaque [comité de pilotage](../pilotage/comite-de-pilotage.md).
Un risque réalisé devient une action dans
[Project-Management](../pilotage/plan-actions.md).

---

## Comment coter

**Probabilité** — 1 improbable · 2 possible · 3 probable · 4 quasi certain
**Impact** — 1 gênant · 2 sensible · 3 grave · 4 rédhibitoire
**Criticité** = probabilité × impact

| Criticité | Ce qu'on en fait |
|---|---|
| **1 – 3** | Surveillé, pas d'action |
| **4 – 7** | Une mitigation écrite, un responsable |
| **8 – 11** | Une action dans le plan d'actions, revue à chaque comité |
| **12 – 16** | Remonté au sponsor. Le projet ne franchit pas son prochain jalon sans décision |

> Coter est moins important que **nommer**. Un risque écrit en une phrase claire
> et coté approximativement vaut infiniment mieux qu'un risque juste coté qui
> n'est jamais formulé.

---

## Registre

| # | Risque | Type | P | I | C | Mitigation | Responsable | Statut | Revu le |
|---|---|---|:-:|:-:|:-:|---|---|:--:|---|
| R01 | `« … »` | `« … »` | `« 2 »` | `« 3 »` | `« 6 »` | `« … »` | `« … »` | `« Ouvert »` | `« JJ/MM »` |
| R02 | | | | | | | | | |

**Types** : Métier · Technique · Données · Organisation · Conformité ·
Fournisseur · Sécurité.
**Statuts** : Ouvert · Mitigé · **Réalisé** (→ plan d'actions) · Clos.

---

## Les risques qu'on retrouve sur presque tous les projets

<!-- COMMENT REMPLIR
  Ce catalogue n'est pas à recopier tel quel : il sert de rampe de lancement.
  Reprendre ceux qui s'appliquent, les reformuler dans les termes du projet, les
  coter, et SUPPRIMER les autres — un registre gonflé de risques génériques ne
  se relit pas, et c'est un registre qui ne se relit pas qui laisse passer le
  vrai risque.
-->

| Risque type | Ce qu'il donne concrètement | Mitigation qui marche |
|---|---|---|
| **La donnée de reprise est plus sale que prévu** | La reprise déborde de plusieurs semaines, ou l'application démarre avec des données fausses | Extraire un échantillon réel **pendant le cadrage**, pas au moment de la reprise |
| **Le référent métier n'est pas disponible** | Les questions de cadrage s'empilent, l'équipe tranche à sa place | Un créneau récurrent posé au calendrier dès le jalon 1 |
| **Le périmètre grossit sans décision** | La charge dérape sans qu'on puisse dire où | Toute demande nouvelle passe par le journal des modifications des exigences, avec son coût |
| **La migration livrée en recette ne l'est pas en production** | Le déploiement échoue en production après une recette réussie | Deux VM indépendantes : la double application est une **étape du runbook**, pas une vigilance |
| **Le port choisi entre en collision sur la VM** | Le service ne démarre pas, ou en écrase un autre | Allocation vérifiée dans `ITS-53/Azure-Infra` **contre les upstreams nginx**, qui font foi |
| **L'AIPD est découverte tardivement** | La mise en production est bloquée par un avis manquant | La [grille AIPD](../conformite/grille-aipd.md) se remplit au cadrage, pas à la recette |
| **Le testeur est nommé mais jamais étiqueté** | Personne ne peut ouvrir l'espace de test ; la campagne glisse | L'étiquetage fait partie du jalon « prêt à recetter » |
| **L'intégration tierce n'est pas disponible en recette** | Les tests se font sur des données fabriquées, les défauts sortent en production | Mode « intégration non configurée » explicite, et un cas de test qui le couvre |
| **Une seule personne connaît le déploiement** | Toute mise en service dépend de sa présence | `docs/DEPLOIEMENT.md` écrit **avant** la première mise en service, et rejoué par quelqu'un d'autre |
| **Le projet est un POC qui part en production** | Ni registre, ni recette, ni runbook | Le passage allégé → complet est une décision de comité, pas un glissement |

---

## Hypothèses de travail

<!-- COMMENT REMPLIR
  Une hypothèse est un risque qu'on a choisi de ne pas coter parce qu'on la croit
  vraie. L'écrire permet, le jour où elle se révèle fausse, de savoir tout de
  suite ce qui s'écroule avec elle.
-->

| # | Hypothèse | Si elle est fausse | Vérifiée quand ? | Par qui ? |
|---|---|---|---|---|
| H1 | `« … »` | `« Ce qui casse, concrètement. »` | `« … »` | `« … »` |

---

## Journal des risques réalisés

| # | Risque | Réalisé le | Ce qui s'est passé | Action ouverte | Coût constaté |
|---|---|---|---|---|---|
| `« R0N »` | `« … »` | `« JJ/MM »` | `« … »` | `« réf. dans le plan d'actions »` | `« … »` |

> Ce tableau se relit **au démarrage du projet suivant**. C'est la seule façon
> qu'un risque réalisé serve à quelque chose : les risques types de la section
> précédente sont tous nés d'un projet où ils ont coûté quelque chose.
