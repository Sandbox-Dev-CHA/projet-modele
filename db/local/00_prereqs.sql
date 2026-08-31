-- =====================================================================
--  00_prereqs.sql — prérequis SIMULÉS de la Supabase, pour le dev local.
--
--  Sur les VM, ces objets viennent de Supabase elle-même. En local, on ne
--  monte pas toute la pile pour développer : on recrée le strict minimum
--  dont les migrations ont besoin.
--
--  DÉVELOPPEMENT UNIQUEMENT. Ce fichier n'est jamais appliqué sur une VM.
-- =====================================================================
create schema if not exists core;

create table if not exists core.client (
  id           uuid primary key default gen_random_uuid(),
  nom          text not null,
  created_at   timestamptz not null default now()
);

-- Déclencheur d'horodatage, fourni par Supabase en temps normal.
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'service_role') then
    create role service_role nologin;
  end if;
end
$$;
