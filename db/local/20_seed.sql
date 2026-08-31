-- =====================================================================
--  20_seed.sql — un jeu de départ minimal, pour développer.
--  Aucun secret, et aucune adresse inventée : les comptes de démonstration
--  d'un vrai projet se prennent dans l'annuaire du groupe.
-- =====================================================================
set search_path to projet_modele, public;

insert into job_function (code, label, hourly_cost)
values ('developpeur', 'Développeur', 0),
       ('chef_projet', 'Chef de projet', 0)
on conflict (code) do nothing;

insert into app_user (email, display_name, roles, active)
values ('direction@it-solutions.cloud', 'Direction (dev)', '{direction,membre}', true),
       ('membre@it-solutions.cloud', 'Membre (dev)', '{membre}', true)
on conflict (email) do nothing;
