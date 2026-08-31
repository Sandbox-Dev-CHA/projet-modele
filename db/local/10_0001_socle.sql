-- =====================================================================
--  0001_socle.sql
--  Le socle : le schéma de l'application, son rôle applicatif, les comptes
--  et les fonctions (métiers).
--
--  POURQUOI UN SCHÉMA DÉDIÉ plutôt que `public` : la Supabase de chaque VM
--  est partagée entre les applications qui y tournent. Un schéma par
--  application, avec son propre rôle, est ce qui empêche une application
--  d'aller lire les données d'une autre — et ce qui rend un dump lisible.
--
--  POURQUOI LES RÔLES SONT EN BASE et non dans le jeton : un jeton dit qui
--  l'on est, pas ce que l'on a le droit de faire. Retirer un droit ne doit
--  pas attendre l'expiration d'une session.
--
--  Idempotente. C'est la règle : une migration se rejoue sans effet.
-- =====================================================================
create schema if not exists projet_modele;
set search_path to projet_modele, public;

-- Le métier d'un collaborateur : il porte le coût horaire, parfois l'accès à
-- un écran. Il ne donne AUCUN droit par lui-même — c'est le rôle qui le fait.
create table if not exists job_function (
  id           uuid primary key default gen_random_uuid(),
  code         text not null unique,
  label        text not null,
  hourly_cost  numeric(10, 2),
  created_at   timestamptz not null default now()
);

create table if not exists app_user (
  id               uuid primary key default gen_random_uuid(),
  email            text not null unique,
  display_name     text,
  -- Les rôles GLOBAUX du compte. Ce qui se donne par désignation sur un objet
  -- n'a pas sa place ici : l'y remettre recréerait le rôle global qu'on évite.
  roles            text[] not null default '{}',
  job_function_id  uuid references job_function (id) on delete set null,
  -- Un compte désactivé n'entre pas : il ne se voit pas refuser un droit.
  active           boolean not null default true,
  last_login_at    timestamptz,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

drop trigger if exists app_user_updated_at on app_user;
create trigger app_user_updated_at
  before update on app_user
  for each row execute function public.set_updated_at();

-- Journal d'audit : qui a fait quoi, et quand. À alimenter par le greffon
-- d'audit. C'est le recours quand une donnée a changé sans qu'on sache d'où.
create table if not exists audit_log (
  id          bigserial primary key,
  actor_id    uuid references app_user (id) on delete set null,
  action      text not null,
  detail      jsonb,
  created_at  timestamptz not null default now()
);

create index if not exists audit_log_created_idx on audit_log (created_at desc);
