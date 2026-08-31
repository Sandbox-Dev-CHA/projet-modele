# Architecture — « Nom du projet »

<!--
  TRAME. Emplacements balisés « … ». Supprimer les blocs de consigne au fur et
  à mesure. Ce document se met à jour à CHAQUE décision structurante, pas une
  fois pour toutes au cadrage.
-->

## Vue d'ensemble

<!-- CONSIGNE : le schéma d'abord. Un lecteur qui voit les couches comprend la
     moitié du document sans le lire. Garder les noms de composants réels. -->

```
Navigateur (« mode d'authentification »)
   │  https://« domaine »
   ▼
nginx (VM « environnement ») ── « contrôle d'accès » ── TLS
   ├── /            → conteneur web  (127.0.0.1:« port », nginx + SPA statique)
   └── /api/        → conteneur api  (127.0.0.1:« port », Fastify)
                          │
                          ▼
                    PostgreSQL (Supabase DE CETTE VM, schéma « nom_du_schema »)
```

- **web** : SPA Vue 3 servie en statique. Configuration runtime injectée au
  démarrage du conteneur (build-once / promote).
- **api** : API REST Fastify. Porte l'identité, l'autorisation et « … ».
- **shared** : types, énumérations et règles de droit partagés front/api.

> **Une Supabase PAR VM.** STAGING et PROD ont chacune la leur, partagée entre
> les applications de la machine. Le cloisonnement vient du schéma dédié et de
> son rôle applicatif, pas de l'isolement du serveur.

> **Les ports font foi côté nginx.** Le registre d'`ITS-53/Azure-Infra` dit
> l'intention ; les upstreams de la VM disent ce qui tourne. En cas de
> divergence, c'est le déployé qui gagne — et on note la divergence ici.

---

## Identité & rôles

<!-- CONSIGNE : dire comment on s'authentifie, PUIS comment se décide un droit.
     Si les droits ont plusieurs échelles (global / par objet), c'est LE point
     à écrire noir sur blanc : c'est la source de bogue la plus fréquente. -->

Authentification : « SSO Microsoft Entra direct (OAuth2 Authorization Code,
client confidentiel, cookie de session) — ou autre, à préciser ».

**Échelles de droits** :

- **globaux** — « les rôles qui valent sur tout, et où ils sont portés » ;
- **par « objet »** — « les rôles qui ne valent que sur un objet donné, et d'où
  ils se lisent ».

La décision de droit est **unique et partagée** (`packages/shared`), appelée par
l'interface pour afficher, par l'API pour autoriser. « Nommer ici les fonctions
qui tranchent. »

---

## Modèle de données (schéma `« nom_du_schema »`)

<!-- CONSIGNE : ne PAS tenir ici la liste exhaustive des tables — elle se
     périmera. Décrire le noyau, les invariants, et renvoyer aux migrations. -->

| Table | Rôle |
|---|---|
| `« table »` | « ce qu'elle porte » |
| `« table »` | « ce qu'elle porte » |
| `« table »` | « ce qu'elle porte » |

> Ce tableau décrit le **noyau**. Le schéma vit et grandit : **la liste à jour,
> ce sont les migrations**, dont chaque en-tête porte la décision qui l'a
> motivée. Ne pas se fier à ce tableau pour connaître l'état du schéma.

**Isolation** : un schéma dédié, un rôle Postgres applicatif, RLS activée,
« ce qui est lu en seule lecture sur un schéma partagé ».

**Ce qui est garanti par la base** (contrainte ou déclencheur, et non par le
code) : « la liste — c'est ce qui rend l'invariant intenable à contourner ».

---

## Cycles de vie

<!-- CONSIGNE : un cycle par objet qui en a un. Écrire les transitions
     INTERDITES autant que les autorisées : c'est ce qu'on vient chercher ici. -->

- **« Objet »** : `« état »` → `« état »` | `« état »`
- **« Objet »** : `« état »` → `« état »` → `« état »`

« Les transitions refusées, et ce qu'elles protègent. »

---

## Décisions structurantes

<!-- CONSIGNE : une ligne par décision, avec la RAISON et ce qu'on a écarté.
     C'est la section qu'on relit quand quelqu'un propose de tout refaire. -->

| Décision | Raison | Ce qu'on a écarté |
|---|---|---|
| « … » | « … » | « … » |
| « … » | « … » | « … » |

---

## Écarts au socle du groupe

« Si le projet s'écarte de la pile imposée, l'écrire ici avec la raison.
Supprimer cette section s'il n'y a pas d'écart. »
