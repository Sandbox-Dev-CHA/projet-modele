# Conformité et sécurité

Ce dossier porte ce qu'on doit pouvoir **montrer** : à un auditeur, au DPO, à un
client qui demande où vivent ses données.

| Fichier | Ce que c'est | Quand |
|---|---|---|
| [`registre-des-traitements.md`](registre-des-traitements.md) | La fiche de traitement du projet, au sens de l'article 30 | Au cadrage, dès qu'une donnée personnelle est traitée |
| [`grille-aipd.md`](grille-aipd.md) | Faut-il une analyse d'impact ? La grille tranche, et garde la trace | Au cadrage, **avant** le développement |
| [`checklist-securite.md`](checklist-securite.md) | Le contrôle avant mise en service | Avant chaque mise en production |
| [`reversibilite.md`](reversibilite.md) | Comment on rend les données et on s'en va | Au cadrage, pas à la fin |

---

## Les deux raisons de remplir ces documents au cadrage

**Parce qu'ils décident du modèle de données.** Une durée de conservation
implique une date d'échéance en base et une purge. Une base légale « consentement »
implique de stocker le consentement, sa date et son retrait. Découvrir ces
exigences après la première migration coûte une migration de plus et une reprise.

**Parce qu'une AIPD manquante bloque une mise en production**, et qu'elle se
découvre presque toujours au moment où l'on veut livrer. La
[grille](grille-aipd.md) prend dix minutes au cadrage ; l'AIPD elle-même prend
des semaines si elle est nécessaire et qu'on ne l'a pas vue venir.

---

## Ce qui est posé pour tout projet du groupe

Ces éléments viennent du socle et n'ont pas à être rediscutés projet par projet.
Ils se **reprennent** dans le registre, ils ne s'inventent pas.

| | |
|---|---|
| Hébergement | VM Azure du groupe, région `« à préciser »` |
| Base de données | Supabase auto-hébergée **sur la VM**, schéma dédié par application |
| Cloisonnement | Un schéma et un rôle applicatif par application ; la Supabase d'une VM est partagée entre les applications qui y tournent, c'est le schéma qui les sépare |
| Exposition | Conteneurs sur `127.0.0.1` ; le nginx de la VM est le seul écouteur public |
| Chiffrement en transit | TLS terminé par nginx |
| Authentification | SSO du groupe — Entra ID via Authelia |
| Environnements | STAGING et PROD, deux VM **indépendantes**, deux Supabase, deux jeux de données |
| Sous-traitant d'hébergement | Microsoft Azure |
| DPO du groupe | `« Nom, contact »` |
| Référent sécurité | `« Nom, contact »` |

> **Conséquence souvent oubliée :** deux VM indépendantes signifient deux jeux de
> données personnelles. Une purge, un export ou une suppression demandée par une
> personne doit être faite **des deux côtés**. Le registre doit le dire.

---

## Ce que ces documents ne sont pas

Ils ne sont pas un avis juridique. Ils rassemblent les faits techniques et
organisationnels dans la forme attendue, pour qu'une personne compétente — le DPO
— puisse trancher. Une case cochée ici n'engage personne : c'est la relecture par
le DPO qui vaut validation, et sa date s'écrit dans le registre.

Les commandes `/audit-rgpd` et `/generer-aipd` produisent une première version de
ces documents à partir du dossier de compréhension et de l'architecture. Elles
ne dispensent d'aucune relecture.
