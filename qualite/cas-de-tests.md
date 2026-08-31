# Cas de tests — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Un cas de test est un scénario qu'on REJOUE à chaque campagne. Il n'est pas un
  défaut, il n'est pas une story : il est la question qu'on repose à
  l'application à chaque livraison.

  Ce catalogue est la source ; il s'alimente au fil des stories, pas la veille de
  la recette. Il se saisit ensuite dans l'espace « 🧪 Tests et améliorations » de
  Project-Management, qui porte l'exécution — voir pilotage/plan-actions.md.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Version** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Nombre de cas** | `« n »` — dont `« n »` Must |
| **Exécution** | Project-Management → 🧪 Tests et améliorations |

---

## Comment s'écrit un cas de test

**Identification :** `CT-NNN`, jamais réattribué.

**Un cas de test se rejoue à l'identique par quelqu'un qui n'a pas écrit
l'application.** C'est le seul critère de qualité qui compte. Trois conséquences
pratiques :

- Il part d'un **état de départ nommé** — pas « connecté », mais « connecté avec
  le compte X, qui porte le rôle Y sur le projet Z ». L'état de départ non écrit
  est la première cause de défaut non reproductible.
- Il décrit un **résultat observable à l'écran**, pas un état en base. Si le
  résultat n'est pas visible, le cas relève du test d'intégration, pas de la
  recette.
- Il ne contient **aucun « vérifier que tout fonctionne »**. Un cas qui ne peut
  pas échouer ne teste rien.

**Une série** regroupe les cas par thème. Elle sert à jouer un sous-ensemble
— « la série Droits » avant une livraison qui touche aux habilitations.

---

## Catalogue

| # | Série | Intitulé | Profil | Priorité | Exigence | Story | Automatisé ? |
|---|---|---|---|:--:|---|---|:--:|
| CT-001 | `« Accès »` | `« Connexion SSO d'un compte du groupe »` | `« tous »` | Must | `« ENF-20 »` | `« UST-002 »` | `« e2e »` |
| CT-002 | `« Accès »` | `« Refus d'un compte hors périmètre »` | — | Must | `« ENF-20 »` | `« UST-002 »` | `« e2e »` |
| CT-003 | `« Droits »` | `« Le profil X ne voit pas l'écran Y »` | `« X »` | Must | `« ENF-21 »` | `« … »` | `« API »` |
| CT-004 | | | | | | | |

**Priorité** — *Must* : bloque la mise en production s'il est KO. *Should* :
réserve acceptable, corrigée dans la version suivante. *Could* : confort.

**Automatisé** — `e2e` (Playwright) · `API` (vitest) · `a11y` (axe-core) ·
`manuel`. Un cas automatisé reste au catalogue : il documente ce qui est vérifié,
et sert de référence quand le test tombe.

---

## Détail des cas

<!-- COMMENT REMPLIR
  Ne détailler ici que les cas MANUELS et les cas Must. Les cas automatisés sont
  décrits par leur test — le dupliquer en prose crée une deuxième vérité qui
  divergera.
-->

### CT-001 — « Connexion SSO d'un compte du groupe »

| | |
|---|---|
| **Série** | `« Accès »` |
| **Priorité** | Must |
| **Profil** | `« … »` |
| **Exigence** | `« ENF-20 »` |
| **Prérequis** | `« Le compte X existe dans l'annuaire et porte le rôle Y. »` |

| # | Action | Résultat attendu |
|---|---|---|
| 1 | `« Ouvrir l'adresse de STAGING. »` | `« La page de connexion du SSO s'affiche. »` |
| 2 | `« S'authentifier avec le compte X. »` | `« L'application s'ouvre sur l'accueil. »` |
| 3 | `« Lire l'en-tête. »` | `« Le nom d'affichage du compte X apparaît. »` |

**En cas d'échec** — qualifier la nature (bug / amélioration / évolution) et
l'impact, décrire l'anomalie, joindre une capture ou le journal d'erreur, puis
**« Signaler aux développeurs »** : le cas devient une remontée sans ressaisie.

---

### CT-002 — « … »

`« Dupliquer le bloc ci-dessus. »`

---

## Les cas qu'on retrouve sur tout projet

<!-- COMMENT REMPLIR
  Rampe de lancement, pas liste à recopier. Reprendre ceux qui s'appliquent,
  les reformuler dans les termes du projet, supprimer les autres.
-->

| Série | Cas | Pourquoi il compte |
|---|---|---|
| Accès | Connexion d'un compte du groupe | Le premier écran que voit un utilisateur |
| Accès | Refus d'un compte hors périmètre | Un accès trop large ne se voit jamais tout seul |
| Droits | Chaque rôle sur chaque écran réservé | Une garde oubliée est une faille, pas une gêne |
| Droits | Appel direct de l'API sans passer par l'écran | Masquer un bouton n'est pas une protection |
| Données | Refus d'une saisie invalide, avec le bon message | Un refus qui n'explique pas fait appeler le support |
| Données | Impossibilité de saisir une valeur calculée | Deux vérités contradictoires, sinon |
| Cycle de vie | Chaque transition autorisée, et une interdite | Les transitions interdites ne sont testées nulle part ailleurs |
| Irréversible | Confirmation nommant l'objet avant suppression | Le seul rempart avant une perte de données |
| Intégration | Comportement quand l'intégration n'est pas configurée | C'est le mode nominal en local et en CI |
| Exploitation | Sonde de santé : API et base | Ce qu'on regarde en premier quand ça tombe |
| Exploitation | **Restauration réelle d'une sauvegarde** | Une sauvegarde jamais restaurée n'est pas une sauvegarde |
| Accessibilité | Parcours principal au clavier seul | Ce que l'outil automatique n'attrape pas |
| Accessibilité | Contrastes dans les **deux** thèmes | Une couleur nouvelle n'existe souvent que dans un seul |
| RGPD | Export des données d'une personne | Exigé, et jamais essayé avant qu'on le demande |
| RGPD | Purge à l'échéance de conservation | Idem |

---

## Journal des campagnes

| Campagne | Date | Version | Cas joués | OK | KO | Remontées ouvertes |
|---|---|---|:--:|:--:|:--:|:--:|
| `« C1 »` | `« JJ/MM »` | `« v1.0 »` | `« n »` | `« n »` | `« n »` | `« n »` |
