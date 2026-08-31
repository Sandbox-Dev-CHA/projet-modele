# La stack du groupe

Ce document est **normatif**. Il ne se remplit pas : il se lit, et il s'applique.
Tout écart est une **dérogation**, et une dérogation s'écrit.

La raison tient en une phrase : une équipe qui rejoue le choix de sa pile à
chaque projet paie deux fois — une fois en délibération, une fois en dette, parce
que personne ne sait plus dépanner l'application du voisin. Le socle n'est pas
imposé parce qu'il serait le meilleur dans l'absolu ; il est imposé parce qu'il
est **le même partout**.

---

## 1. Le socle

| Couche | Technologie | Non négociable |
|---|---|---|
| Interface | **Vue 3** + TypeScript + Vite | ✔ |
| Style | **Tailwind CSS** | ✔ |
| Design system | **`altoneo-charting`** (composants `Alt*`) | ✔ |
| Magasin d'état | **Pinia**, un magasin par domaine métier | ✔ |
| Routage | **vue-router** | ✔ |
| API | **Fastify** + TypeScript | ✔ |
| Validation | **zod**, au bord — entrées HTTP et configuration | ✔ |
| Base de données | **PostgreSQL**, via Supabase auto-hébergée sur la VM | ✔ |
| Partage front / API | Paquet **`@its/shared`** : types, DTO, **règles de droit** | ✔ |
| Tests API | **vitest**, en intégration sur une **vraie base** | ✔ |
| Tests de bout en bout | **Playwright**, accessibilité par **axe-core** | ✔ |
| Conteneurisation | **Docker**, images multi-étapes, registre `ghcr.io` | ✔ |
| Intégration continue | **GitHub Actions**, `build-once → ghcr.io → SSH` | ✔ |
| Hébergement | **VM Azure** du groupe, STAGING et PROD indépendantes | ✔ |
| Exposition | **nginx** de la VM, seul écouteur public | ✔ |
| Authentification | **SSO du groupe** — Entra ID via Authelia | ✔ |
| Organisation du dépôt | **Monorepo** npm workspaces : `apps/web`, `apps/api`, `packages/shared` | ✔ |
| Runtime | **Node 20** ou plus | ✔ |
| Langue | **Français** partout : branches, commits, commentaires, libellés, erreurs | ✔ |

---

## 2. Les règles d'architecture qui vont avec

Elles ne sont pas des préférences de style : chacune règle un problème qui s'est
déjà produit.

| Règle | Ce qu'elle évite |
|---|---|
| **Tout le SQL vit dans `src/repos/`**, et nulle part ailleurs | Une requête perdue dans une route qu'on ne retrouve pas le jour d'une migration |
| **Une route valide, garde, appelle, répond** — rien d'autre | Du métier dans le transport, intestable sans HTTP |
| **Une règle de droit ne s'écrit qu'une fois**, dans `packages/shared` | Une règle recopiée dans un écran qui diverge du serveur, et l'écart découvert en recette |
| **Les droits se vérifient côté API** | Une fonction réservée ouverte à qui sait forger une requête |
| **Ce qui doit être vrai partout se met en base** — contrainte, déclencheur | Le cinquième chemin d'écriture, celui qu'on n'avait pas prévu, qui oublie la règle |
| **Une valeur calculée n'a aucune porte d'écriture** | Deux vérités contradictoires, sans arbitre |
| **Ce qu'on ne tient pas, on ne le recopie pas** | Une copie qui diverge, et un lecteur incapable de savoir laquelle ment |
| **Une migration porte sa décision et sa raison**, en français, et elle est idempotente | Un schéma dont plus personne ne sait pourquoi il est comme ça |
| **Rien ne dépend du réseau en test** | Une CI rouge à cause d'un tiers, et des tests qu'on finit par désactiver |
| **Le design system n'est pas contourné** | Deux écrans du groupe qui ne se ressemblent plus |

---

## 3. Le catalogue — quoi utiliser quand le socle ne suffit pas

<!-- COMMENT REMPLIR (ce document seulement)
  Ce catalogue s'enrichit par PULL REQUEST SUR LE MODÈLE, jamais projet par
  projet. Un besoin non couvert se remonte ici : c'est ce qui évite que quatre
  applications utilisent quatre bibliothèques de dates différentes.
-->

| Besoin | Ce qu'on utilise | Ce qu'on n'utilise pas, et pourquoi |
|---|---|---|
| Dates | `« à arbitrer — voir §5 »` | — |
| Tableaux de données | Composants `Alt*` du design system | Une grille tierce : elle réimporte son propre style |
| Graphiques | `« à arbitrer »` | — |
| Génération PDF | `« à arbitrer »` | — |
| Génération Word | `outils/docx-charte/` | Un convertisseur générique : il perd la charte |
| Export CSV | `apps/api/src/lib/csv.ts` — à reprendre | Une bibliothèque : le besoin tient en trente lignes |
| Animation | GSAP, avec parcimonie | — |
| Envoi de courriel | Microsoft Graph, via le SSO du groupe | Un SMTP applicatif : un secret de plus à tenir |
| Fichiers déposés | `« à arbitrer »` | Stockage en base : la base grossit et les sauvegardes s'allongent |
| Files d'attente | `« aucune — si le besoin apparaît, c'est une décision d'architecture »` | — |

**Une entrée `« à arbitrer »` est un appel :** le premier projet qui rencontre le
besoin tranche, documente son choix dans son
[journal des décisions](../pilotage/journal-des-decisions.md), et **ouvre une PR
sur ce modèle** pour remplir la ligne. C'est ainsi que le catalogue se remplit —
pas par une réunion préalable qui trancherait des besoins que personne n'a
encore.

---

## 4. Ce qui n'est PAS dans le socle, et pourquoi

| Absent | Pourquoi |
|---|---|
| Rendu côté serveur (SSR) | Applications internes derrière SSO : ni référencement, ni premier affichage critique. Le coût d'exploitation ne se justifie pas |
| ORM | Le SQL est écrit, relu et optimisable. Un ORM déplace la difficulté sans la supprimer, et rend les requêtes lentes invisibles |
| GraphQL | Un consommateur unique — notre propre interface. La souplesse ne sert personne et coûte une couche |
| Micro-services | Volumétrie et équipe ne le justifient sur aucun projet du groupe. Ce serait acheter de la latence et des pannes partielles |
| Kubernetes | Deux VM, Docker Compose et nginx suffisent. On dépanne ce qu'on comprend |
| Tests unitaires systématiques | Le SQL n'est pas simulé, donc l'intégration attrape ce qui casse. L'unitaire reste pour les fonctions pures et tordues |
| Base NoSQL | Les données du groupe sont relationnelles et le resteront |

---

## 5. Déroger

Un projet peut s'écarter du socle. Ce n'est pas interdit : c'est **écrit**.

| # | Étape |
|---|---|
| 1 | Écrire l'écart et sa raison dans le [journal des décisions](../pilotage/journal-des-decisions.md), au format d'une décision : problème, choix, alternatives écartées, ce que ça coûte |
| 2 | Le reporter dans la section **« Écarts assumés au socle »** du `CLAUDE.md` du projet — c'est le fichier que lit tout arrivant, humain ou agent |
| 3 | Le faire valider par `« le référent technique du groupe »` |
| 4 | Dire s'il est **résorbable**, et à quelle échéance |

**Ce qu'on ne peut pas déroger** — parce que la dérogation casserait autre chose
que le projet :

| Non dérogeable | Ce que la dérogation casserait |
|---|---|
| Authentification par le SSO du groupe | La gestion des identités et des départs |
| Droits vérifiés côté API | La sécurité, purement et simplement |
| Schéma Postgres dédié par application | Le cloisonnement entre applications d'une même VM |
| Conteneurs sur `127.0.0.1`, nginx seul public | L'exposition réseau de la VM |
| Ports alloués dans `ITS-53/Azure-Infra` | Les autres applications de la VM |
| Français dans le dépôt | La relecture par ceux qui ne codent pas |

> Un écart silencieux n'est pas une décision : c'est une dette que le suivant
> paiera, sans savoir qu'elle en était une.

---

## 6. Faire évoluer ce document

Il ne se modifie pas dans un projet dérivé. Une évolution du socle se propose
par **pull request sur `ITS-53/Projet-Modele`**, et profite à tous les projets
suivants — voir [`EVOLUTION-DU-MODELE.md`](EVOLUTION-DU-MODELE.md).

Le corollaire : ce document ne contient **que ce qui vaut pour tout le monde**.
Ce qui n'est vrai que d'un projet appartient à son dépôt.
