# Stratégie de test — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Une stratégie de test tient en deux pages. Ce qu'on attend d'elle : dire ce
  qu'on teste, à quel niveau, et surtout CE QU'ON NE TESTE PAS et pourquoi.

  La dernière partie est celle qui manque partout, et c'est la seule qui
  protège : sans elle, chaque défaut sorti en production devient un procès
  rétrospectif « il aurait fallu le tester », alors que le vrai sujet est de
  savoir si on avait décidé de ne pas le tester, ou si on l'avait oublié.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Version** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Référent qualité** | `« Nom »` |
| **Parcours** | `« allégé / complet »` |

---

## 1. Ce qu'on cherche à éviter

<!-- COMMENT REMPLIR
  Trois à cinq scénarios de défaillance, du plus grave au moins grave, dans les
  termes du métier. C'est ce classement qui décide où va l'effort de test — pas
  un pourcentage de couverture.
-->

| # | Ce qui ne doit pas arriver | Gravité | Ce qui le prévient |
|---|---|:--:|---|
| 1 | `« Un utilisateur voit les données d'une entité à laquelle il n'a pas droit. »` | Rédhibitoire | `« Test d'intégration du refus sur chaque route. »` |
| 2 | `« Une valeur calculée diverge de sa source. »` | Grave | `« … »` |
| 3 | `« … »` | | |

---

## 2. Les niveaux retenus

| Niveau | Outil | Ce qu'il couvre ici | Qui l'écrit | Quand il tourne |
|---|---|---|---|---|
| Intégration API | vitest, vraie base | `« … »` | Le développeur | À chaque PR |
| Bout en bout | Playwright | `« le parcours principal : … »` | Le développeur | À chaque PR |
| Accessibilité | axe-core | `« les écrans : … »` | Le développeur | À chaque PR |
| Recette métier | Humain, sur STAGING | `« … »` | Le testeur | Avant chaque mise en production |

**Pas de tests unitaires isolés par défaut.** Ils se justifient sur une fonction
pure et tordue — un calcul de récurrence, un analyseur de format — où le test
d'intégration serait lent et illisible. Ailleurs, ils vérifient surtout que le
code fait ce que le code fait.

`« Les fonctions qui, dans ce projet, méritent un test unitaire : … »`

---

## 3. Les seuils

| | Valeur | Bloquant ? |
|---|---|:--:|
| Couverture de lignes de l'API | `« ≥ 70 % »` | Oui, en CI |
| Couverture des `src/repos/` et `src/routes/` | `« ≥ 80 % »` | `« … »` |
| Cas de tests **Must** en OK avant mise en production | 100 % | Oui |
| Défauts bloquants ouverts avant mise en production | 0 | Oui |
| Violations d'accessibilité de gravité *serious* ou *critical* | 0 | `« … »` |

> Un seuil de couverture est un **garde-fou contre l'effondrement**, pas un
> objectif de qualité. Il empêche qu'un pan entier parte sans aucun test ; il ne
> dit rien de la pertinence de ceux qui existent. Le viser pour lui-même produit
> des tests qui appellent du code sans rien affirmer.

---

## 4. Les données de test

| | |
|---|---|
| Base de test | Postgres jeté à chaque exécution (`compose.dev.yml`, service de CI) |
| Jeu de départ | `db/local/20_seed.sql` |
| Fixtures | Posées par chaque suite, **suffixées** pour l'isolation |
| Comptes de test | Posés par `test/globalSetup.ts` |

**Une fixture ne dépend ni d'une migration, ni du jeu de démonstration.** Sinon
le jour où l'un des deux change, une suite sans rapport tombe — et on cherche la
cause du mauvais côté.

**On n'invente jamais une donnée d'annuaire.** Comptes de démonstration, jeux
d'essai, captures : les personnes et les adresses viennent de l'annuaire réel du
groupe. Une adresse fabriquée finit toujours par recevoir un vrai courriel.

`« Volumétrie du jeu de test pour les mesures de performance : … »`

---

## 5. Ce qu'on ne teste PAS, et pourquoi

<!-- COMMENT REMPLIR
  La section la plus importante du document. Chaque ligne est une décision
  assumée : le jour où un défaut sort de cette zone, on saura qu'on l'avait
  accepté, et on pourra rouvrir la décision au lieu de chercher un coupable.
-->

| Ce qui n'est pas testé automatiquement | Pourquoi | Comment on couvre le risque |
|---|---|---|
| `« Le rendu visuel du design system »` | `« Il est testé chez lui ; le retester ici doublerait la maintenance sans rien attraper. »` | `« Revue visuelle en recette. »` |
| `« Les intégrations tierces en réel »` | `« Rien ne dépend du réseau en test. »` | `« Un cas de test couvre le mode "intégration non configurée" ; le mode réel se vérifie en recette sur STAGING. »` |
| `« La montée en charge »` | `« Volumétrie de N utilisateurs, sans pic. »` | `« Mesure ponctuelle sur STAGING avant mise en service. »` |
| `« … »` | `« … »` | `« … »` |

---

## 6. Les environnements

| | Local | Intégration continue | STAGING | PROD |
|---|---|---|---|---|
| Base | Postgres `compose.dev.yml` | service Postgres jeté | Supabase de la VM STAGING | Supabase de la VM PROD |
| Intégrations | non configurées | non configurées | `« réelles / bac à sable »` | réelles |
| Qui y teste | le développeur | la CI | le testeur | personne — on n'essaie pas en production |

> Les deux VM sont **indépendantes**. Une migration appliquée en recette n'est
> pas appliquée en production : c'est deux gestes, à deux moments, et l'oubli du
> second est la cause la plus fréquente d'un déploiement qui échoue en production
> après une recette réussie.

---

## 7. Le rôle du testeur

Le testeur travaille dans **Project-Management**, espace *🧪 Tests et
améliorations* — voir [le mode d'emploi](../pilotage/plan-actions.md).

| Il fait | Il ne fait pas |
|---|---|
| Écrire et rejouer les cas de tests | Décréter qu'un défaut est corrigé |
| Régler un cas en À tester / OK / KO | Valider la phase Tests elle-même |
| Qualifier un défaut (nature, priorité) et le décrire | Trier les remontées |
| Promouvoir un cas KO en remontée | |
| Commenter et rouvrir une remontée | |

**Le testeur ne déclare pas un bug corrigé.** S'il le pouvait, le statut « À
tester », par lequel le développeur lui rend la main, n'aurait plus de sens : la
passe de main entre les deux disparaîtrait, et avec elle la vérification.

`« Testeurs de ce projet, et étiquetage fait le : … »` — un testeur non étiqueté
sur le projet ne voit pas l'espace de test. C'est la cause la plus fréquente
d'une campagne qui ne démarre pas.

---

## 8. Contrôle avant la première campagne

| Point | Fait ? |
|---|:--:|
| Chaque exigence **Must** a au moins un cas de test | `« ☐ »` |
| Chaque critère d'acceptation a son test automatisé ou son cas de test | `« ☐ »` |
| Les testeurs sont nommés **et étiquetés** sur le projet | `« ☐ »` |
| L'environnement STAGING est à jour de la dernière migration | `« ☐ »` |
| Le jeu de données de recette est posé | `« ☐ »` |
| La règle de prononcé de recette est écrite et connue des deux parties | `« ☐ »` |
