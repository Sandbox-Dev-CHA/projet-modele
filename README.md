# Projet-Modèle — le socle de tout projet du groupe

> ### ⚠ Dérivation bac à sable
>
> **Ce dépôt est une copie de [`ITS-53/Projet-Modele`](https://github.com/ITS-53/Projet-Modele)
> version `1.1.0`, publiée dans l'organisation de formation `Sandbox-Dev-CHA`.**
>
> Il existe pour que les alternants et apprentis travaillent sur le vrai socle
> sans accès à l'organisation de production. **Le socle fait toujours autorité :**
> en cas de divergence, c'est `ITS-53/Projet-Modele` qui a raison.
>
> **Deux écarts assumés, et deux seulement :**
>
> 1. Les jobs `images`, `deploy-staging` et `deploy-prod` ont été **retirés** de
>    `.github/workflows/ci-cd.yml`. Cette organisation ne déploie sur aucune VM du
>    groupe et ne détient aucun des secrets requis.
> 2. Un `.github/CODEOWNERS` a été **ajouté** — il n'existe pas dans le socle. Il
>    demande automatiquement la relecture de `@Sandbox-Dev-CHA/maintainers` sur
>    chaque pull request, ce dépôt étant instancié par des alternants.
>
> Tout le reste est conservé à l'identique, y compris `infra/` et
> `docs/DEPLOIEMENT.md`, qui restent à lire : ils décrivent ce qui se passe
> réellement en production.
>
> **Une amélioration ne se corrige pas ici.** Elle part en pull request sur
> `ITS-53/Projet-Modele`, puis se reporte ici — voir
> [`docs/EVOLUTION-DU-MODELE.md`](docs/EVOLUTION-DU-MODELE.md).

Ce dépôt est un **modèle**. On ne développe pas dedans : on le duplique au
démarrage d'un projet, on le renomme, et on remplit ce qu'il contient.

Il porte quatre choses :

- un **socle applicatif qui tourne** — Vue 3 + Fastify + Postgres, conteneurisé,
  avec sa CI, ses deux environnements et ses tests ;
- la **méthode** : le parcours complet d'un projet, du cahier des charges au
  procès-verbal de recette, avec une trame par livrable ;
- les **conventions de développement** de la maison ;
- l'**outillage** : les agents et commandes de cadrage, les trames Word chartées
  et la fabrique qui produit les documents Altonéo.

Version du modèle : voir [`.modele-version`](.modele-version) et le
[journal](CHANGELOG.md).

---

## Démarrer un projet

Ce dépôt est un *template repository* : le bouton **« Use this template »** crée
un dépôt neuf avec ce contenu et un historique vierge.

```bash
gh repo create Sandbox-Dev-CHA/<nom-du-projet> \
  --template Sandbox-Dev-CHA/projet-modele --public --clone
cd <nom-du-projet>

node outils/initialiser.mjs <nom-du-projet>   # renomme partout (15 fichiers)
npm install
cp apps/api/.env.example apps/api/.env        # DATABASE_URL, SESSION_SECRET…

docker compose -f compose.dev.yml up -d db    # Postgres local sur :55432
npm run dev:api                               # http://localhost:3100
npm run dev:web                               # http://localhost:5173
```

L'écran d'accueil affiche l'état de la chaîne — environnement, API, base,
identité. S'il est vert, tout est branché : il ne reste qu'à le remplacer par le
premier écran réel du projet.

**Puis le cadrage, avant la première ligne de code.** Le point d'entrée est
[`cadrage/README.md`](cadrage/README.md) : il donne les deux parcours (allégé et
complet), les 18 livrables, et l'ordre dans lequel ils s'enchaînent.

---

## Le parcours d'un projet

```
CAHIER DES CHARGES → EXIGENCES → BACKLOG → ARCHITECTURE → CHIFFRAGE
                                    ↓
                        PLANS PAR STORY → CODE → CAS DE TESTS
                                                       ↓
                                        RECETTE → MISE EN PRODUCTION
```

| Dossier | Ce qu'il porte | Point d'entrée |
|---|---|---|
| [`cadrage/`](cadrage/) | L'amont : CDC, exigences fonctionnelles et non fonctionnelles, risques, traçabilité | [README](cadrage/README.md) |
| [`backlog/`](backlog/) | Epics, user stories, critères d'acceptation | [README](backlog/README.md) |
| [`plans/`](plans/) | Un plan d'implémentation par story | [README](plans/README.md) |
| [`qualite/`](qualite/) | Stratégie de test, cas de tests, cahier de recette, DoR/DoD | [README](qualite/README.md) |
| [`conformite/`](conformite/) | Registre RGPD, grille AIPD, contrôle de sécurité, réversibilité | [README](conformite/README.md) |
| [`pilotage/`](pilotage/) | Plan d'actions, comité de pilotage, journal des décisions | [README](pilotage/README.md) |
| [`docs/`](docs/) | La doc technique et utilisateur du projet | [Charte documentaire](docs/CHARTE-DOCUMENTAIRE.md) |

Une règle tient tout le reste : **une exigence sans story ne sera pas livrée ;
une story sans critères ne pourra pas être déclarée finie ; un critère sans cas
de test ne sera pas vérifié.**

**Deux parcours.** Un POC de trois semaines n'a pas besoin du même appareil
qu'une application client qui traite des données de santé. Chaque trame dit ce
qui est obligatoire dans l'un et dans l'autre. Le doute tranche vers le complet.

---

## Ce que contient le socle applicatif

```
apps/web/              SPA Vue 3 + TS + Vite + Tailwind + design system altoneo-charting
  src/pages/             un écran = un fichier
  src/stores/            Pinia, un magasin par domaine
  src/lib/               client API (un seul point d'appel), configuration runtime
  e2e/                   Playwright : parcours du socle + accessibilité (axe-core)
apps/api/              API REST Fastify + TS
  src/config.ts          configuration validée au démarrage (zod)
  src/plugins/db.ts      pool Postgres, avec les conversions posées à la frontière
  src/plugins/auth.ts    identité, rôles lus en base, gardes par rôle
  src/routes/            health, me — la forme attendue d'une route
  test/                  vitest, intégration sur une VRAIE base, seuils de couverture
packages/shared/       types, DTO et RÈGLES DE DROIT partagés front/api
db/local/              miroir de développement des migrations + jeu de départ
infra/                 compose STAGING et compose PROD
.github/workflows/     CI : base de service, typecheck, tests, couverture, e2e, images, déploiement
.claude/               les agents et commandes de cadrage, versionnés avec le dépôt
outils/initialiser.mjs renomme le projet partout
outils/docx-charte/    la fabrique des documents Word chartés
```

**Ce qui est déjà branché** : configuration validée au démarrage, pool Postgres
avec ses conversions de type, identité et rôles lus en base, gardes par rôle,
gestion d'erreur qui explique le refus, client API unique, magasin d'identité,
sonde de santé, images multi-étapes, injection de configuration au démarrage du
conteneur, CI complète, tests d'intégration et de bout en bout.

**Ce qui reste à faire au démarrage** : brancher le SSO (le greffon
d'authentification a son point d'accroche), et remplacer les deux rôles d'exemple
par ceux du projet.

La stack est **figée** — voir [`docs/STACK.md`](docs/STACK.md). Tout écart est
une dérogation, et une dérogation s'écrit.

---

## Tester

```bash
npm test                    # intégration API, sur une vraie base
npm run test:couverture     # + rapport de couverture et seuils bloquants
npm run test:e2e            # Playwright : parcours et accessibilité
npm run test:e2e:ui         # Playwright en mode interactif
```

Les quatre niveaux de test et ce que chacun attrape :
[`qualite/README.md`](qualite/README.md).

---

## Deux environnements, deux Supabase

L'application se déploie sur **deux VM indépendantes**, chacune avec sa propre
Supabase :

| | STAGING | PROD |
|---|---|---|
| Branche | `staging` | `main` (sous approbation) |
| Compose | `infra/compose.staging.yml` | `infra/compose.prod.yml` |
| Images | `…:staging` | `…:prod` — la **même**, promue |
| Base | Supabase de la VM STAGING | Supabase de la VM PROD |
| Ports | à allouer dans `ITS-53/Azure-Infra` | à allouer séparément |

Conséquence à retenir : **une migration appliquée en recette n'est pas appliquée
en production.** C'est deux gestes, à deux moments — et l'oubli du second est la
cause la plus fréquente d'un déploiement qui échoue en production après une
recette réussie.

Les conteneurs n'écoutent que sur la boucle locale : le nginx de la VM est le
seul écouteur public.

---

## Les trois marques des trames

| Marque | Ce que c'est | Ce qu'on en fait |
|---|---|---|
| `« texte »` | Un emplacement à remplir | Remplacer, chevrons compris |
| Bloc `<!-- CONSIGNE -->` ou encadré orange | Une consigne de rédaction | Supprimer une fois la section écrite |
| *Exemple — en italique gris* | Un modèle de formulation | Supprimer ou réécrire |

Pour vérifier qu'un document est prêt : chercher le **chevron ouvrant**. S'il en
reste, il reste du travail.

---

## Markdown ou Word ?

Ce qui **vit avec le code** reste en Markdown : il se relit dans une pull
request, il se corrige en même temps que le code.

Ce qui **part vers un client, une direction ou une formation** devient un Word
charté, produit depuis les trames de [`modeles/`](modeles/).

Les deux ne se doublonnent pas : le Word est une *mise en forme* d'un contenu qui
a d'abord été vérifié dans le dépôt.

---

## Les documents déjà écrits, à ne pas réécrire

Ceux-ci se **lisent** et se gardent tels quels dans le projet dérivé :

- **[`docs/STACK.md`](docs/STACK.md)** — la stack figée, les règles
  d'architecture, le catalogue de bibliothèques, et la procédure de dérogation.
- **[`docs/CHARTE-DOCUMENTAIRE.md`](docs/CHARTE-DOCUMENTAIRE.md)** — ce qu'on
  documente, quand, et comment.
- **[`qualite/definition-of-done.md`](qualite/definition-of-done.md)** — les
  portes d'entrée et de sortie d'une story.
- **[`pilotage/plan-actions.md`](pilotage/plan-actions.md)** — comment on suit un
  projet dans l'application de plans d'actions, et ce qu'on laisse dans GitHub.
- **[`modeles/Guide-developpeur-IT-Solutions.docx`](modeles/)** — la méthode de
  bout en bout, le socle et ses raisons, l'anatomie d'une application, le cycle
  quotidien, la livraison, les règles de la maison et les pièges connus.
  À lire une fois avant de démarrer un projet.

---

## Faire évoluer ce modèle

Une convention qui change, un piège qui se répète d'un projet à l'autre : c'est
**ici** qu'on l'écrit, pas dans chaque dépôt dérivé. Une pull request sur ce
dépôt profite à tous les projets suivants.

Le versionnage et la procédure de report dans un projet déjà démarré sont dans
[`docs/EVOLUTION-DU-MODELE.md`](docs/EVOLUTION-DU-MODELE.md).

> Le corollaire : ce modèle ne contient **que ce qui vaut pour tout le monde**.
> Ce qui n'est vrai que d'un projet appartient à son dépôt.
