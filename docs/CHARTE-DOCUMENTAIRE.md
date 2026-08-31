# Charte documentaire

Ce que tout projet du groupe doit documenter, quand l'écrire, et comment.

Cette charte **ne se remplit pas** : elle se lit, et on la laisse telle quelle
dans le projet dérivé. Trois autres documents sont dans ce cas —
[`STACK.md`](STACK.md), [`../qualite/definition-of-done.md`](../qualite/definition-of-done.md)
et [`../pilotage/plan-actions.md`](../pilotage/plan-actions.md) — parce qu'ils
disent la règle du groupe, pas le contenu d'un projet.

---

## 1. Les documents attendus

### Ce dossier — la documentation du produit fini

| Document | À qui il s'adresse | Quand l'écrire |
|---|---|---|
| [`../CLAUDE.md`](../CLAUDE.md) | Ceux qui codent — humains et agents | **Dès le premier jour**, puis à chaque piège rencontré |
| [`STACK.md`](STACK.md) | Les techniques | Il ne s'écrit pas : il se lit, et il s'applique |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Les techniques | Au cadrage, puis à chaque décision structurante |
| [`DEPLOIEMENT.md`](DEPLOIEMENT.md) | Celui qui met en service, et celui qui dépanne | **Avant** la première mise en service, jamais après |
| [`GUIDE-DEMARRAGE.md`](GUIDE-DEMARRAGE.md) | L'utilisateur final | Quand l'application devient utilisable par quelqu'un d'autre |
| [`GUIDE-PAR-ROLE.md`](GUIDE-PAR-ROLE.md) | L'utilisateur final | Dès qu'il y a plus d'un profil d'utilisateur |

### Ailleurs dans le dépôt — la documentation du projet

| Où | Ce qu'on y écrit |
|---|---|
| [`../cadrage/`](../cadrage/) | Cahier des charges, exigences, risques, traçabilité |
| [`../backlog/`](../backlog/) | Epics, user stories, critères d'acceptation |
| [`../plans/`](../plans/) | Un plan d'implémentation par story |
| [`../qualite/`](../qualite/) | Stratégie de test, cas de tests, cahier de recette, DoR/DoD |
| [`../conformite/`](../conformite/) | Registre RGPD, grille AIPD, contrôle de sécurité, réversibilité |
| [`../pilotage/`](../pilotage/) | Plan d'actions, comité de pilotage, journal des décisions |

Le parcours complet et l'ordre d'écriture :
[`../cadrage/README.md`](../cadrage/README.md).

Deux outils accompagnent ces documents :

- [`FICHE-DE-COLLECTE.md`](FICHE-DE-COLLECTE.md) — ce qu'il faut réunir **avant**
  d'écrire un guide utilisateur. Une case vide, c'est un chapitre qu'on ne pourra
  pas écrire sans inventer.
- [`../modeles/`](../modeles/) — les trames Word chartées, pour les documents
  destinés à circuler hors du dépôt.

> **Markdown ou Word ?** Ce qui vit avec le code reste en Markdown, dans `docs/` :
> il se relit dans une PR, il se corrige en même temps que le code. Ce qui part
> vers un client, une direction ou une formation devient un Word charté, produit
> depuis la trame. Les deux ne se doublonnent pas : le Word est une **mise en
> forme** d'un contenu qui a été vérifié dans le dépôt.

---

## 2. Les trois marques

Les trames de ce dépôt — Markdown comme Word — emploient les mêmes marques.

| Marque | Ce que c'est | Ce qu'on en fait |
|---|---|---|
| `« texte »` | Un emplacement à remplir | Remplacer, chevrons compris |
| Bloc `<!-- COMMENT REMPLIR -->` ou encadré orange | Une consigne de rédaction | Supprimer une fois la section écrite |
| *Exemple — en italique gris* | Un modèle de formulation | Supprimer, ou s'en inspirer et le réécrire |

Pour retrouver tout ce qui reste à remplir avant de livrer un document :
chercher le caractère chevron ouvrant.

---

## 3. Les règles de rédaction

**Dire pourquoi, pas seulement comment.** Une règle expliquée est une règle
respectée ; une règle assénée est contournée. C'est vrai d'un guide utilisateur
comme d'un en-tête de migration.

**Une idée par paragraphe**, et des paragraphes courts. Un guide se lit debout,
devant un écran, pas au calme.

**Pas de conditionnel sur ce qui existe.** Ce qui n'est pas livré va dans le
chapitre « ce que l'application ne fait pas encore », jamais dans une procédure.

**Nommer les écrans exactement comme ils s'appellent** dans l'application,
majuscules comprises. Un guide qui renomme les choses coûte plus qu'il ne rapporte.

**Toute procédure dit QUI la mène.** Sans cela, un lecteur suit une procédure
qu'il n'a pas le droit d'exécuter et croit à une panne.

**Les schémas se dessinent, ils ne se collent pas.** En Markdown, un bloc de code
ou un diagramme Mermaid ; en Word, un tableau charté. Une image collée ne se
corrige pas, ne se cherche pas, et vieillit mal à l'impression.

**Pas de secret d'exploitation dans un document qui circule** : ni mot de passe,
ni jeton, ni clé, ni adresse interne précise. Un runbook nomme les variables,
il ne donne pas leurs valeurs.

---

## 4. La règle de fraîcheur

Un document se périme, le code non. **En cas de doute, le code tranche.**

Trois conséquences pratiques :

1. Quand un document est dépassé, on le corrige — ou on écrit qu'il est dépassé.
   Le laisser mentir en silence est le pire des trois choix.
2. Une décision s'écrit **là où elle s'applique** : un arbitrage sur le schéma va
   dans l'en-tête de la migration, un arbitrage sur un droit dans le fichier de
   règles partagé. Un document séparé se périme ; un commentaire au bon endroit
   se relit.
3. Un document d'audit ou de conformité reste **daté volontairement** : c'est une
   preuve à un instant donné, pas un mode d'emploi. On ne le rafraîchit pas, on
   en écrit un nouveau.

---

## 5. Produire un document Word charté

Les trames Word et leur fabrique sont dans [`../modeles/`](../modeles/) et
[`../outils/docx-charte/`](../outils/docx-charte/).

Deux façons de faire, selon le besoin :

- **Remplir la trame à la main** dans Word — le plus simple pour un document
  ponctuel. Partir du `.dotx` : il ouvre une copie et laisse la trame intacte.
- **Générer par script** — préférable dès qu'un document sera régénéré plusieurs
  fois, ou qu'il contient beaucoup de tableaux. Voir le mode d'emploi de la
  fabrique.

Dans les deux cas, la charte graphique ne se retouche pas : couleurs, police,
en-tête, pied de page et schémas sont posés. Deux documents du groupe doivent
pouvoir être posés côte à côte sans qu'on voie la couture.
