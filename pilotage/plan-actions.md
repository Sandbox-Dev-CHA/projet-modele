# Le plan d'actions — mode d'emploi

Le suivi d'un projet de développement du groupe vit à **deux endroits**, et
seulement deux. Ce document dit lequel porte quoi, et pourquoi la frontière est
là.

| | **Project-Management** | **GitHub** |
|---|---|---|
| Ce qu'il porte | Le **pilotage** : plans d'actions, projets, jalons, budget, temps, réunions, campagnes de test, mise en production, remontées | L'**exécution** : le code, les branches, les PR, le backlog technique |
| Qui le lit | Direction, sponsor, chef de projet, comex, testeurs | L'équipe de développement |
| La question à laquelle il répond | « Où en est-on, et qu'est-ce qui coince ? » | « Qui code quoi, et est-ce que ça passe ? » |
| Adresse | `ITS-53/Project-Management` — `« url de l'instance »` | Le dépôt du projet |

**La frontière tient en une phrase :** ce qu'un non-développeur doit pouvoir lire
vit dans Project-Management ; ce qui n'a de sens que dans un éditeur vit dans
GitHub.

> Ne pas dupliquer. Une action de plan et une issue GitHub qui décrivent le même
> travail divergent à la première mise à jour faite d'un seul côté, et plus
> personne ne sait laquelle ment. Quand un objet doit exister des deux côtés, on
> **relie** — on ne recopie pas.

---

## 1. Les objets, et ce qu'ils veulent dire

### L'emboîtement

```
PLAN D'ACTIONS            créé par la Direction — l'enveloppe d'un axe de travail
   └── ACTION             un chantier ; porte un budget
        └── TÂCHE         le travail réel, affecté à quelqu'un
   └── PROJET             une action promue, une fois validée par la Direction
        ├── Jalons        les points de passage datés
        ├── Budget        estimé / réel / écart / projection
        ├── Temps         les lignes de temps, valorisées selon la fonction
        ├── Réunions GT   avec leur compte rendu
        └── Mise en prod  Tests → Recette → Run, dans cet ordre
```

**Le budget d'un projet est la somme de ses actions.** On saisit l'estimé par
action, au plus tôt : c'est ce qui rend l'écart lisible avant qu'il ne soit
consommé.

**Les dates descendent en cascade** — projet → action → tâche. Une tâche sans
échéance disparaît du Gantt, des jalons et des relances : elle existe, mais plus
personne ne la voit.

### Les espaces adjacents

| Espace | À quoi il sert dans un projet de développement |
|---|---|
| **Idéation** | Recueillir une demande avant qu'elle soit un projet. Une idée validée par la Direction devient une action |
| **Plan de charge** | Voir si la personne qu'on s'apprête à affecter a la place, semaine par semaine |
| **🧪 Tests et améliorations** | L'espace du testeur : cas de tests par projet, réglés À tester / OK / KO |
| **💻 Développement** | L'espace du développeur : applications, remontées, ports STAGING/PROD, synthèse |
| **Mon espace** | Tâches personnelles et pense-bête, rattachables à un projet et à une action |

---

## 2. Qui peut quoi — l'essentiel

L'outil connaît **six rôles** : Direction, Sponsor, Chef de projet, Membre,
Testeur, Comex. Un collaborateur peut en porter plusieurs. Les rôles sont
attribués par la **Direction**, dans Administration → Collaborateurs.

| | Ce qui lui est réservé |
|---|---|
| **Direction** | Crée les **plans d'actions**, valide les projets et les idées, valide les **budgets**, tient l'Administration |
| **Sponsor** | Crée des projets, pilote, saisit le budget, valide Recette et Run |
| **Chef de projet** | Comme le sponsor, au quotidien : actions, tâches, échéances, temps, réunions |
| **Membre** | Fait avancer **ses** tâches, dépose des idées, s'affecte |
| **Comex** | Consultation seule — plans, projets, budgets, plan de charge |
| **Testeur** | Voir ci-dessous : le rôle ne suffit pas |

### Deux ouvertures qui ne passent pas par le rôle

Ce sont les deux pièges de prise en main, et ils se ressemblent :

**L'espace 🧪 Tests et améliorations s'ouvre sur une ÉTIQUETTE**, pas sur le rôle.
Il faut être coché « Testeur au sein du projet » dans les membres du projet, par
la Direction, le sponsor ou le chef de projet. Un collaborateur sans le rôle
Testeur peut parfaitement tester un projet où on l'a étiqueté ; un Testeur
étiqueté nulle part n'a rien à tester, et l'entrée n'apparaît pas dans son menu.

**L'espace 💻 Développement s'ouvre sur une FONCTION**, pas sur le rôle. La
fiche du collaborateur doit porter la fonction « Développeur »
(Administration → Collaborateurs). C'est délibéré : développeur décrit un métier,
pas un niveau de droits — on reste par ailleurs membre, sponsor ou chef de projet
selon les projets.

> **Conséquence pratique pour le lancement d'un projet :** étiqueter les testeurs
> et renseigner la fonction des développeurs fait partie du jalon « prêt à
> recetter ». C'est la cause la plus fréquente d'une campagne qui ne démarre pas
> — et elle se manifeste par une entrée de menu absente, ce qui ressemble à une
> panne.

---

## 3. Le cycle d'un projet de développement dans l'outil

### 3.1 Avant le code

| # | Geste | Où | Qui |
|---|---|---|---|
| 1 | Déposer la demande | **Idéation** | N'importe qui |
| 2 | Classer l'idée dans un plan, la valider → elle devient une **action** | Idéation | Direction |
| 3 | Créer le **projet**, puis le valider → il bascule en gestion de projets | Plans d'actions | Direction |
| 4 | Poser les **membres**, **étiqueter les testeurs**, vérifier les **fonctions** | Fiche projet | Direction / sponsor / CP |
| 5 | Poser les **jalons** du [parcours de cadrage](../cadrage/README.md) | Projet → Jalons | Chef de projet |
| 6 | Saisir le **budget estimé** par action, depuis le [chiffrage](../cadrage/README.md) | Projet → Budget | Sponsor / CP |
| 7 | Faire **valider le budget** | Projet → Budget | Direction |

Les jalons de l'étape 5 reprennent les livrables du parcours : *cadrage validé*,
*architecture arrêtée*, *MVP développé*, *recette prononcée*, *mise en
production*. Chacun porte son **critère de franchissement**, pas seulement sa
date.

### 3.2 Pendant le développement

| Ce qui se passe | Où ça se suit |
|---|---|
| Le travail story par story | **GitHub Project** du dépôt |
| L'avancement du chantier, vu du métier | Action et tâches dans Project-Management |
| Le temps passé, valorisé | Projet → Temps |
| Les points d'équipe et leurs décisions | Projet → Réunions GT, avec compte rendu |
| Un point qui dérape | Marquer l'action **« à risque »** — le sponsor et le chef de projet sont notifiés |

**« À risque » n'est pas un aveu d'échec.** C'est un signal : il notifie, et il
remonte dans les zones de vigilance du [comité de pilotage](comite-de-pilotage.md).
Un chantier qui glisse en silence coûte toujours plus que celui qu'on a signalé
tôt.

**Une story n'est pas une tâche de plan d'actions.** La granularité n'est pas la
même et le lecteur non plus. On crée une tâche de plan d'actions pour ce qui a du
sens hors de l'équipe — « reprise des données reçue », « formation planifiée »,
« validation métier obtenue » — et on laisse les stories dans GitHub.

### 3.3 Recette et mise en production

L'écran **Mise en production** ouvre un dossier et déroule trois phases, **dans
l'ordre, sans en sauter aucune** :

| Phase | Ce qui s'y passe | Qui valide |
|---|---|---|
| **Tests** | Le testeur joue ses cas dans 🧪 Tests et améliorations | Direction / sponsor / CP |
| **Recette** | Le [cahier de recette](../qualite/cahier-de-recette.md) est déroulé, le PV est prononcé | Sponsor / CP |
| **Run** | La mise en production est faite ; le projet passe « en production » | Sponsor / CP |

L'écran de pilotage est ouvert à la Direction, au sponsor, au chef de projet —
et aux collaborateurs de **fonction Développeur**, parce que ce sont eux qui
livrent. Le **valider**, en revanche, reste au sponsor et au chef de projet.

> L'ordre Tests → Recette → Run est la garantie qu'un projet n'arrive pas en
> production sans avoir été testé et recetté. C'est aussi la seule chose qui
> empêche « on livre, on testera après ».

### 3.4 Après la mise en production

Bugs, améliorations et évolutions vivent dans **💻 Développement → Remontées**.
Elles remplacent le classeur `Suivi de projet.xlsm`.

| | |
|---|---|
| Référence | `REM-0001`, posée à la création et **jamais recalculée** |
| Nature | bug · amélioration · évolution — le formulaire s'y adapte |
| Qui dépose | Le développeur, et le **testeur étiqueté**, sur les applications de ses projets |
| Qui trie | Le développeur (statut, affectation, résolution) — **pas le testeur** |
| Pont avec les tests | Un cas de test **KO** se promeut en remontée en un clic, sans ressaisie |
| Export | CSV, colonnes du classeur d'origine |

**Le testeur ne déclare pas un bug corrigé.** Il décrit, commente, rouvre. S'il
pouvait trier, le statut « À tester » — par lequel le développeur lui rend la
main — n'aurait plus de sens.

**Un cas de test et une remontée ne sont pas la même chose** : le cas de test est
un scénario qu'on rejoue à chaque campagne, la remontée un défaut qu'on corrige
une fois. D'où deux écrans, et un pont à sens unique entre eux.

---

## 4. Déclarer l'application dans l'espace Développement

À faire **une fois**, au démarrage, sinon rien du reste ne fonctionne : c'est la
fiche application qui relie le dépôt, le projet et les testeurs autorisés à
écrire dessus.

| Champ | Valeur pour ce projet |
|---|---|
| Nom de l'application | `« … »` |
| Dépôt GitHub | `« ITS-53/… »` |
| Projet rattaché | `« … »` |
| Référent | `« … »` |

**Une application sans projet rattaché n'est visible d'aucun testeur** : sans
rattachement, rien ne fonde sa légitimité à écrire dessus.

La fiche affiche ensuite, **lus en direct et non stockés** :

| Onglet | Source de vérité | Ce que ça implique |
|---|---|---|
| Fichiers Docker | GitHub | Le contenu affiché est celui du dépôt, à l'instant où on le regarde |
| Ports STAGING / PROD | `ITS-53/Azure-Infra` | Pour **déplacer** un port, c'est là-bas que ça se passe, jamais dans l'outil |

C'est délibéré : recopier un Dockerfile ou un port en base créerait une deuxième
vérité qui divergerait au premier déploiement, sans que le lecteur puisse savoir
laquelle des deux ment.

> Si le jeton GitHub n'est pas configuré côté serveur, ces deux onglets affichent
> « intégration non configurée ». Rien ne casse : les remontées et les fiches
> continuent de fonctionner.

---

## 5. Correspondance dépôt ↔ outil

| Livrable du dépôt | Où il se suit dans Project-Management |
|---|---|
| [Parcours de cadrage](../cadrage/README.md) | Les **jalons** du projet |
| [Chiffrage](../cadrage/README.md) | Le **budget estimé**, par action |
| [Backlog](../backlog/backlog.md) | Le **GitHub Project** — pas de recopie |
| [Registre des risques](../cadrage/risques.md) | Un risque **réalisé** devient une action, avec responsable et échéance |
| [Cas de tests](../qualite/cas-de-tests.md) | Saisis dans 🧪 Tests et améliorations |
| [Cahier de recette](../qualite/cahier-de-recette.md) | La phase **Recette** du dossier de mise en production |
| Défauts constatés | Des **remontées**, promues depuis les cas KO |
| [Comité de pilotage](comite-de-pilotage.md) | Portefeuille COPIL, budget, jalons |
| Purges RGPD manuelles | Une **action récurrente**, avec responsable |

---

## 6. Les erreurs qui coûtent

| Erreur | Ce qu'elle produit | Ce qu'il faut faire |
|---|---|---|
| Recopier les stories en tâches de plan d'actions | Deux listes qui divergent dès la première mise à jour | Relier, ne pas recopier |
| Oublier d'étiqueter les testeurs | L'espace de test n'apparaît pas ; la campagne glisse | En faire une étape du jalon « prêt à recetter » |
| Oublier la fonction Développeur | L'écran Développement n'apparaît pas ; le développeur croit à une panne | Administration → Collaborateurs |
| Créer les tâches sans échéance | Elles sortent du Gantt, des jalons et des relances | Les dates descendent en cascade : les poser au niveau projet |
| Saisir le budget en fin de projet | L'écart n'a jamais été pilotable | Estimé par action, dès la validation du projet |
| Sauter la phase Tests | Un projet en production que personne n'a essayé | Tests → Recette → Run, sans exception |
| Corriger un port dans l'outil | Rien ne change : l'outil lit `Azure-Infra`, il ne le tient pas | Modifier `Azure-Infra` |
| Laisser un risque « ouvert » indéfiniment | Le registre cesse d'être lu | À chaque comité : mitigé, réalisé ou clos |

---

## 7. Ce projet dans l'outil

<!-- COMMENT REMPLIR
  À renseigner au démarrage du projet, et à garder à jour. C'est ce qui permet à
  quelqu'un qui arrive de retrouver le suivi sans demander.
-->

| | |
|---|---|
| Plan d'actions | `« nom »` |
| Projet | `« nom »` |
| Sponsor | `« … »` |
| Chef de projet | `« … »` |
| Testeurs **étiquetés** | `« … — étiquetés le JJ/MM »` |
| Développeurs (fonction renseignée) | `« … »` |
| Fiche application créée le | `« JJ/MM »` |
| GitHub Project | `« url »` |
