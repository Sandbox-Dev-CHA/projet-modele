# Le parcours d'un projet

Ce dossier ouvre l'**amont** : ce qu'on va faire, avant d'écrire la première
ligne. Il est le point d'entrée de toute la méthode du groupe — les autres
dossiers (`backlog/`, `qualite/`, `conformite/`, `pilotage/`) en découlent et y
renvoient.

Une règle tient tout le reste : **une exigence sans story ne sera pas livrée ;
une story sans critères ne pourra pas être déclarée finie ; un critère sans cas
de test ne sera pas vérifié.** Le parcours ci-dessous n'existe que pour rendre
cette chaîne impossible à rompre.

---

## 1. Quel parcours pour ce projet ?

Deux parcours, et un seul choix à faire au démarrage. Il s'écrit dans le cahier
des charges (§1) et ne se rejoue pas en cours de route sans décision explicite.

| | **Parcours allégé** | **Parcours complet** |
|---|---|---|
| Pour qui | POC, prototype, outil interne à faible enjeu | Projet client facturé, données sensibles, mise en production durable |
| Durée typique | moins de 6 semaines | au-delà |
| Engagement | aucun engagement contractuel externe | périmètre, délais ou budget engagés |
| Données | aucune donnée personnelle, ou strictement internes et non sensibles | données personnelles, de santé, RH ou financières |

**Le doute tranche vers le complet.** Un projet qu'on croyait jetable et qui
finit en production sans registre de traitements ni recette est le scénario que
ce tableau existe pour éviter. Passer d'allégé à complet en cours de route est
toujours possible — et coûte le rattrapage des documents sautés.

> **Un POC qui va en production n'est plus un POC.** Le jour où l'on décide de
> le garder, on repasse le parcours complet **avant** la mise en service, pas
> après.

---

## 2. Les livrables, dans l'ordre

Légende : **●** obligatoire · **○** recommandé, à justifier si absent · **—** sans objet

| # | Livrable | Où | Allégé | Complet | Produit par |
|---|---|---|:--:|:--:|---|
| 1 | [Cahier des charges](cahier-des-charges.md) | `cadrage/` | ● | ● | Le demandeur, aidé de `/completer-cdc` |
| 2 | Dossier de compréhension | `cadrage/comprehension.md` | ○ | ● | `/analyser-cdc` |
| 3 | [Exigences fonctionnelles](exigences-fonctionnelles.md) | `cadrage/` | ● | ● | Le cadrage, depuis le CDC |
| 4 | [Exigences non fonctionnelles](exigences-non-fonctionnelles.md) | `cadrage/` | ○ | ● | Le cadrage, depuis le CDC |
| 5 | [Backlog et user stories](../backlog/backlog.md) | `backlog/` | ● | ● | `/generer-backlog` |
| 6 | Architecture | `docs/ARCHITECTURE.md` | ● | ● | `/proposer-archi` |
| 7 | [Registre des risques](risques.md) | `cadrage/` | ○ | ● | Le chef de projet |
| 8 | Chiffrage | `chiffrage/` | — | ● | `/chiffrer` |
| 9 | [Stratégie de test](../qualite/strategie-de-test.md) | `qualite/` | ○ | ● | Le référent qualité |
| 10 | [Registre des traitements](../conformite/registre-des-traitements.md) | `conformite/` | ○ | ● | `/audit-rgpd` |
| 11 | [Grille AIPD](../conformite/grille-aipd.md) | `conformite/` | — | ● | `/audit-rgpd` puis `/generer-aipd` |
| 12 | [Plan d'actions](../pilotage/plan-actions.md) | Project-Management | ○ | ● | Le chef de projet |
| 13 | [Plans d'implémentation](../plans/) | `plans/` | ○ | ● | `/planifier-story` |
| 14 | [Matrice de traçabilité](tracabilite.md) | `cadrage/` | ○ | ● | `/verifier-cadrage` |
| 15 | [Cas de tests](../qualite/cas-de-tests.md) | `qualite/` | ● | ● | Le testeur |
| 16 | [Cahier de recette](../qualite/cahier-de-recette.md) | `qualite/` | — | ● | Le testeur et le chef de projet |
| 17 | [Déploiement](../docs/DEPLOIEMENT.md) | `docs/` | ● | ● | Celui qui met en service |
| 18 | [Guides utilisateur](../docs/GUIDE-DEMARRAGE.md) | `docs/` | ○ | ● | Le rédacteur, avec la [fiche de collecte](../docs/FICHE-DE-COLLECTE.md) |

Les lignes 1 à 8 se font **avant** le premier commit fonctionnel. Les lignes 9 à
14 accompagnent le développement. Les lignes 15 à 18 conditionnent la mise en
service — la 17 s'écrit **avant** elle, jamais après.

---

## 3. L'enchaînement, en une image

```
                 CAHIER DES CHARGES
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
    Exigences F.   Exigences NF.   Registre RGPD
          │              │              │
          └──────┬───────┴──────────────┘
                 ▼
             BACKLOG  ──────►  Architecture  ──────►  Chiffrage
          (epics, US,           (docs/)                (charge,
           critères)               │                    TCO, planning)
                 │                 │                        │
                 ├─────────────────┴────────────────────────┘
                 ▼
        Plan d'implémentation par story  (plans/)
                 │
                 ▼
              CODE  ────►  Cas de tests  ────►  Cahier de recette
                 │                                     │
                 ▼                                     ▼
          Plan d'actions (suivi)              Mise en production
```

Chaque flèche est une **dépendance de contenu**, pas seulement de calendrier :
un backlog écrit sans exigences produit des stories qu'on ne peut rattacher à
rien, et une recette écrite sans critères d'acceptation devient une opinion.

---

## 4. Ce que ce dossier contient

| Fichier | Ce que c'est |
|---|---|
| [`cahier-des-charges.md`](cahier-des-charges.md) | La trame du CDC — 9 sections, plus un volet contractuel pour les prestations facturées |
| [`exigences-fonctionnelles.md`](exigences-fonctionnelles.md) | Les EF numérotées, avec règles de gestion et priorité MoSCoW |
| [`exigences-non-fonctionnelles.md`](exigences-non-fonctionnelles.md) | Performance, disponibilité, sécurité, accessibilité — **avec des valeurs chiffrées** |
| [`risques.md`](risques.md) | Le registre des risques, tenu et relu, pas écrit une fois |
| [`tracabilite.md`](tracabilite.md) | La matrice exigence → story → test → livraison |

Trois autres fichiers apparaissent ici **en cours de projet**, produits par les
commandes et absents du modèle : `cdc-extrait.md` (conversion du CDC Word),
`comprehension.md` (dossier de compréhension) et `questions-de-cadrage.md`.

---

## 5. Les marques des trames

Identiques dans tout le dépôt, Markdown comme Word — voir la
[charte documentaire](../docs/CHARTE-DOCUMENTAIRE.md).

| Marque | Ce que c'est | Ce qu'on en fait |
|---|---|---|
| `« texte »` | Un emplacement à remplir | Remplacer, chevrons compris |
| Bloc `<!-- COMMENT REMPLIR -->` | Une consigne de rédaction | Supprimer une fois la section écrite |
| *Exemple — en italique* | Un modèle de formulation | Supprimer, ou s'en inspirer et le réécrire |

Pour savoir si un document est prêt : **chercher le chevron ouvrant.** S'il en
reste, il reste du travail.

---

## 6. La règle qui vaut pour toutes ces trames

**On ne comble jamais une lacune en inventant.** Un champ qu'on ne sait pas
remplir se marque `« À COMPLÉTER — question posée à X le JJ/MM »`. Une valeur
inventée traverse tout le parcours sans qu'on la revoie : elle devient une
exigence, puis une story, puis un test qui passe — et personne ne saura jamais
qu'elle n'a jamais été validée par personne.

Un « sans objet » est acceptable **s'il est justifié en une ligne**. Sans
justification, il est indiscernable d'un oubli.
