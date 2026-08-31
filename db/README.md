# Base de données — développement local

La **source de vérité du schéma** est [`ITS-53/Azure-Infra`](https://github.com/ITS-53/Azure-Infra)
(`supabase/migrations/`), appliquée sur la **Supabase de chaque VM** — STAGING et
PROD en ont chacune une. Ce dossier n'en est qu'un **miroir de développement**,
pour disposer d'une base locale sans monter toute la pile Supabase.

| Fichier | Rôle |
|---|---|
| `00_prereqs.sql` | Prérequis Supabase **simulés** (schéma `core`, déclencheur d'horodatage, rôles). **Dev uniquement.** |
| `10_0001_socle.sql` | Copie de la migration canonique `0001`. À resynchroniser si elle évolue. |
| `20_seed.sql` | Jeu de départ. Aucun secret, aucune adresse inventée. |

## Démarrer

```bash
docker compose -f compose.dev.yml up -d db     # Postgres sur localhost:55432
```

Les scripts d'init ne s'exécutent **qu'une fois**, sur base vide. Pour repartir
de zéro :

```bash
docker compose -f compose.dev.yml down -v && docker compose -f compose.dev.yml up -d db
```

## Resynchronisation

Après toute évolution de `supabase/migrations/00XX_*.sql` côté Azure-Infra :
recopier le fichier ici avec son préfixe d'ordre, puis `down -v && up`.

**Une migration qui n'existe que dans ce dépôt n'existe pas** : c'est côté
Azure-Infra qu'elle doit être poussée, sinon la CI construira sur un schéma
différent de celui des VM.
