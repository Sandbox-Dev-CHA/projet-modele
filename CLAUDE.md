# « Nom du projet » — conventions du dépôt

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Les emplacements sont balisés « … ». Tout ce qui n'est pas entre chevrons est
  la norme de la maison : à garder tel quel, sauf divergence assumée — auquel
  cas on l'écrit dans la dernière section, avec sa raison.

  Pour les retrouver tous : chercher le caractere chevron ouvrant.
  Supprimer ce commentaire une fois le fichier rempli.

  Un CLAUDE.md se lit au démarrage de CHAQUE session : s'il dépasse deux écrans,
  il cesse d'être lu. Préférez le couper que le gonfler — le détail va dans docs/.
-->

« Ce que fait l'application, en deux phrases : pour qui, et à la place de quoi. »

Ce fichier est lu au démarrage de chaque session. Il dit **comment on travaille
ici** et **ce qu'il ne faut pas casser**. Le reste est dans [`docs/`](docs/).

---

## Commandes

```bash
npm install                 # toutes les workspaces
npm run build               # shared → api → web (dans cet ordre, obligatoire)
npm run typecheck
npm test                    # intégration API, sur une vraie base
npm run test:couverture     # + seuils de couverture (bloquants en CI)
npm run test:e2e            # Playwright : parcours du socle + accessibilité

npm run dev:api             # API sur http://localhost:3100
npm run dev:web             # SPA sur http://localhost:5173 (proxy /api → :3100)

docker compose -f compose.dev.yml up -d db      # Postgres local (hôte :55432)
docker compose -f compose.dev.yml down -v       # repartir d'une base vierge
```

`@its/shared` doit être **construit avant** l'API et le web : les deux
l'importent en tant que paquet, pas en source. Un test qui échoue sur des types
absents commence presque toujours par un `build:shared` oublié.

---

## Structure

```
apps/web/      SPA Vue 3 + TS + Vite + Tailwind, design system altoneo-charting
  src/pages/         un écran = un fichier
  src/components/    composants partagés entre écrans
  src/stores/        Pinia, un magasin par domaine métier
  src/composables/   logique réutilisable
  src/lib/           client API, dates, affichage, préférences
  e2e/               Playwright : parcours et accessibilité (axe-core)
apps/api/      API REST Fastify + TS
  src/routes/        HTTP : validation zod, gardes de droits, appel des repos
  src/repos/         SQL. Tout le SQL vit ici, et nulle part ailleurs
  src/lib/           métier transverse
  src/plugins/       config, pool Postgres, auth, droits, audit — posés une fois
  test/              vitest, tests d'intégration sur une vraie base
packages/shared/  types, énumérations et RÈGLES DE DROIT partagés front/api
db/local/      miroir de développement des migrations (source : ITS-53/Azure-Infra)
infra/         compose déployé sur la VM
docs/          architecture, guides, runbooks, stack figée

cadrage/       CDC, exigences fonctionnelles et non fonctionnelles, risques, traçabilité
backlog/       epics, user stories, critères d'acceptation
plans/         un plan d'implémentation par story
qualite/       stratégie de test, cas de tests, cahier de recette, DoR/DoD
conformite/    registre RGPD, grille AIPD, contrôle de sécurité, réversibilité
pilotage/      plan d'actions, comité de pilotage, journal des décisions
```

**Où mettre quoi.** Une règle de droit va dans `packages/shared`, jamais recopiée
dans un écran. Une requête SQL va dans un repo. Une route ne fait que valider,
garder, appeler, répondre.

---

## Les règles à ne pas casser

**1. Les droits se vérifient côté API.** Masquer un bouton n'est pas une
protection : c'est le refus côté serveur qui l'est. Une garde oubliée sur une
route est une faille, pas une gêne.

**2. Une règle de droit ne s'écrit qu'une fois**, dans `packages/shared`, et
l'interface comme l'API l'appellent. La réécrire dans un composant, c'est la voir
diverger du serveur — et découvrir l'écart en recette.

**3. Ce qui doit être vrai partout se met en base** : une contrainte, un
déclencheur. Quand quatre chemins écrivent sur une table, le cinquième oubliera
la règle applicative — et c'est celui qu'on n'avait pas prévu.

**4. Une valeur calculée ne se saisit jamais.** Un total, un avancement, un
statut dérivé : s'ils sont calculés, ils n'ont aucune porte d'écriture. Sinon la
valeur saisie contredit la valeur calculée et plus personne ne sait laquelle croire.

**5. Ce qu'on ne tient pas, on ne le recopie pas.** Une donnée tenue par un autre
système est **lue** chez lui à l'affichage. Une copie diverge au premier
changement, et celui qui la consulte ne peut pas savoir laquelle ment.

**6. Une migration porte sa décision et sa raison** dans son en-tête, en
français, avant la moindre ligne de SQL. Elle est **idempotente** et gardée par
un contrôle de schéma. C'est la documentation la plus lue du dépôt.

**7. Rien ne dépend du réseau en test.** Une intégration non configurée rend un
état explicite (« intégration non configurée ») et n'échoue pas. C'est le mode
nominal en local et en CI.

**8. Le commentaire dit POURQUOI.** Le code dit déjà ce qu'il fait. Un
commentaire qui paraphrase est du bruit ; un commentaire qui retient un arbitrage
— et ce qu'on a écarté — évite qu'on le rejoue dans six mois.

**9. Un refus s'explique.** Le message dit ce qui bloque **et** ce qu'il faut
corriger. « Validation impossible » n'aide personne.

**10. On n'invente jamais une donnée d'annuaire.** Comptes de démonstration,
jeux d'essai, captures : les personnes et les adresses viennent de l'annuaire
réel du groupe. Une adresse fabriquée finit toujours par recevoir un vrai
courriel.

**11. Le nom du projet ne se recopie pas à la main.** Il apparaît dans le nom
de paquet, le schéma SQL, le chemin de recherche Postgres, les images, le chemin
sur la VM et la sonde de santé. `node outils/initialiser.mjs <nom>` les change
tous — en oublier un ne casse rien tout de suite, ça se voit au premier
déploiement, quand deux applications se disputent le même schéma.

« Ajouter ici les règles PROPRES à ce projet — un invariant métier, un cycle de
vie qu'on ne peut pas court-circuiter, une donnée qui ne doit jamais sortir. »

---

## Base de données

La **source de vérité du schéma** est `ITS-53/Azure-Infra`
(`supabase/migrations/`). Elle s'applique sur **la Supabase de chaque VM** :
STAGING et PROD ont chacune la leur, et une migration livrée sur l'une n'est
pas livrée sur l'autre.

Schéma dédié : `« nom_du_schema »` — la Supabase d'une VM est partagée entre les
applications qui y tournent ; c'est le schéma, et son rôle applicatif, qui les
cloisonnent. `db/local/` n'est qu'un **miroir de développement**.

Après toute nouvelle migration : la recopier dans `db/local/` avec son préfixe
d'ordre, puis `down -v && up`. **Le miroir doit être poussé côté Azure-Infra** —
une migration qui n'existe que dans le dépôt applicatif n'existe pas.

Deux conversions sont posées à la frontière (`plugins/db.ts`) : les colonnes
`date` restent des chaînes `AAAA-MM-JJ` (pas de décalage de fuseau), et les
`numeric` deviennent des nombres (sinon `'100' + '50'` concatène et `'9' > '100'`
est vrai).

---

## Tests

`vitest`, en **intégration sur une vraie base** — le SQL n'est pas simulé.

- Chaque suite pose ses propres données et les isole en suffixant les noms.
- **Une fixture ne dépend ni d'une migration, ni du jeu de démonstration.**
- Tester le refus autant que la réussite : un droit non éprouvé finit par sauter.
- `fileParallelism: false` dès que des référentiels globaux sont en jeu.
- Les **seuils de couverture** montent avec le projet et ne redescendent pas :
  un seuil abaissé pour faire passer une PR ne remonte jamais.

`playwright`, en **bout en bout**, pour ce qui traverse plus d'une couche —
interface, proxy, API, base. Une passe **axe-core** contrôle l'accessibilité sur
les deux thèmes. Ce qui tient dans l'API seule reste dans `apps/api/test/`.

Détail : [`qualite/README.md`](qualite/README.md).

« Pièges de test propres à ce projet, s'il y en a. »

---

## Interface

- Design system **altoneo-charting** (composants `Alt*`), exclu du pré-bundle
  Vite : sinon deux instances du module et les `provide/inject` ne correspondent
  plus.
- **Mise à jour en place** : l'écran de chargement ne s'affiche qu'au **premier**
  chargement ; une mutation met à jour le magasin sur place. Pas de clignotement.
- Thème clair/sombre, taille de texte et contraste élevé sont des préférences de
  compte : toute couleur nouvelle existe dans les deux thèmes.
- Les avatars se rendent avec la référence renvoyée par l'API, jamais reconstruite
  à la main — une référence fabriquée perd l'indicateur de photo.

---

## Déploiement

`build-once → ghcr.io → SSH` : branche **`staging`** → VM STAGING,
**`main`** → VM PROD sous approbation.

| | STAGING | PROD |
|---|---|---|
| Branche | `staging` | `main` (sous approbation) |
| Images | `ghcr.io/its-53/« projet »-{web,api}:staging` | `…:prod` |
| Compose | `infra/compose.staging.yml` | `infra/compose.prod.yml` |
| Chemin sur la VM | `/opt/stacks/« projet »/` | idem |
| Ports (web / api) | `« à allouer »` | `« à allouer »` |
| Base | Supabase **de la VM STAGING** | Supabase **de la VM PROD** |
| URL | `« url »` | `« url »` |

Les deux VM sont **indépendantes** : chacune a sa Supabase, son fichier
d'environnement et ses ports. Ce qui est vrai de l'une ne l'est pas de l'autre —
une migration, un réglage ou un jeton se pose deux fois.

**Les ports s'attribuent dans `ITS-53/Azure-Infra`** et se vérifient contre les
upstreams nginx de la VM, qui font foi en cas de divergence avec le registre.
Ne jamais poser un port sans avoir vérifié la collision.

« État réel du déploiement : automatique, ou manuel ? Si le pipeline est bridé
(variable d'activation absente, secrets non posés), le dire ICI — sinon on croit
une correction livrée alors qu'elle ne l'est pas. »

---

## Démarrer un nouveau projet

Le parcours complet, ses deux niveaux et ses 18 livrables :
[`cadrage/README.md`](cadrage/README.md).

Le cadrage précède le code. Dans l'ordre, avant la première ligne :

1. **Comprendre** le cahier des charges — et lister les zones d'ombre à lever
   plutôt que de les combler soi-même.
2. **Compléter** le cahier des charges à partir de réponses obtenues, jamais
   inventées.
3. **Cadrer** : backlog (stories + critères d'acceptation), architecture,
   chiffrage.
4. **Planifier** chaque story avant de la coder : approche, impact base, contrat
   d'API, tests attendus.
5. **Vérifier la cohérence** : chaque exigence dans une story, chaque story dans
   un plan, aucun livrable qui en contredise un autre.

Une exigence sans story ne sera pas livrée ; une story sans critères ne pourra
pas être déclarée finie.

---

## Documentation attendue

| Fichier | Quand l'écrire |
|---|---|
| `cadrage/cahier-des-charges.md` | En premier — rien ne démarre sans lui |
| `cadrage/exigences-*.md` | Au cadrage ; les non fonctionnelles portent des **valeurs**, pas des adjectifs |
| `backlog/backlog.md` | Au cadrage, depuis les exigences |
| `docs/ARCHITECTURE.md` | Au cadrage, et à chaque décision structurante |
| `conformite/grille-aipd.md` | Au cadrage — une AIPD découverte tardivement bloque la mise en production |
| `qualite/strategie-de-test.md` | Au cadrage, dont « ce qu'on ne teste pas, et pourquoi » |
| `docs/DEPLOIEMENT.md` | **Avant** la première mise en service, pas après |
| `qualite/cahier-de-recette.md` | Avant la campagne, pas pendant |
| `docs/GUIDE-DEMARRAGE.md` | Quand l'application est utilisable par quelqu'un d'autre |
| `docs/GUIDE-PAR-ROLE.md` | Dès qu'il y a plus d'un profil d'utilisateur |
| Ce fichier | Dès le premier jour, et mis à jour à chaque piège rencontré |

Un document se périme, le code non : **en cas de doute, le code tranche.** Quand
un document est dépassé, le corriger ou le dire — ne pas le laisser mentir.

---

## Style

Français partout : branches, commits, commentaires, libellés, messages d'erreur.

Une **branche par tranche fonctionnelle**, nommée d'après le sujet, et une **pull
request** dont le titre dit ce que l'utilisateur gagne — pas le nom technique de
ce qu'on a ajouté.

---

## Écarts assumés au socle

> **Ce dépôt est lui-même une dérivation** de `ITS-53/Projet-Modele` version
> `1.1.0`, publiée dans l'organisation de formation `Sandbox-Dev-CHA`. Le socle
> fait autorité : en cas de divergence, c'est lui qui a raison, et une
> amélioration part en pull request là-bas avant d'être reportée ici.
>
> **Écarts de la dérivation, au nombre de deux :**
>
> 1. Les jobs `images`, `deploy-staging` et `deploy-prod` sont **retirés** de
>    `.github/workflows/ci-cd.yml` — cette organisation ne déploie sur aucune VM
>    du groupe et ne détient aucun des secrets requis. Le chapitre
>    « Déploiement » ci-dessus et `docs/DEPLOIEMENT.md` restent conservés et
>    valables : ils décrivent ce qui se passe sur un vrai projet.
> 2. Un `.github/CODEOWNERS` est **ajouté** (absent du socle), qui demande la
>    relecture de `@Sandbox-Dev-CHA/maintainers` sur chaque pull request.
>
> Un projet créé depuis ce modèle **remplace ce paragraphe** par ses propres
> écarts.

La stack est figée : [`docs/STACK.md`](docs/STACK.md). Ce qui n'est **pas**
dérogeable y est listé — SSO du groupe, droits côté API, schéma dédié,
conteneurs sur la boucle locale, ports alloués dans `Azure-Infra`, français.

« Si ce projet s'écarte du socle du groupe — autre base, autre framework, pas de
monorepo — l'écrire ici avec la RAISON, et la décision complète dans
`pilotage/journal-des-decisions.md`. Un écart expliqué est une décision ; un
écart silencieux est une dette que le suivant paiera. Supprimer cette section si
le projet suit le socle. »
