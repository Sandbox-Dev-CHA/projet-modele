# Cahier de recette — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Le cahier de recette est le document d'UNE campagne : une version, une date,
  un périmètre, un verdict. Il ne se met pas à jour — on en écrit un nouveau à
  la campagne suivante. C'est une preuve à un instant donné, pas un mode
  d'emploi (charte documentaire, §4).

  Le catalogue des scénarios, lui, vit dans cas-de-tests.md et se rejoue.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Campagne** | `« C1 »` |
| **Version recettée** | `« v1.0.0 »` — image `« ghcr.io/its-53/…:staging@sha256:… »` |
| **Environnement** | STAGING — `« url »` |
| **Période** | du `« JJ/MM »` au `« JJ/MM »` |
| **Testeurs** | `« Noms »` |
| **Prononcé par** | `« Nom, fonction »` |

---

## 1. La règle de sortie

<!-- COMMENT REMPLIR
  À écrire AVANT la campagne, et à faire lire aux deux parties. Une règle de
  prononcé discutée pendant la campagne se discute toujours en faveur de celui
  qui parle le plus fort.
-->

La recette est **prononcée** si, et seulement si :

| Condition | Valeur |
|---|---|
| Cas de tests **Must** en OK | 100 % |
| Défauts de gravité **bloquante** ouverts | 0 |
| Défauts de gravité **majeure** ouverts | `« ≤ n, listés en réserves »` |
| Cas de tests Should en OK | `« ≥ n % »` |

Elle est **prononcée avec réserves** si les défauts restants sont mineurs et
listés, chacun avec une échéance de correction.

Elle est **refusée** dans tous les autres cas. Un refus n'est pas un échec du
projet : c'est le mécanisme qui empêche une mise en production prématurée de
devenir un incident.

**Recette tacite :** `« prononcée d'office après N jours ouvrés sans retour »` —
`« applicable / sans objet »`.

---

## 2. Gravité et priorité

| Gravité | Ce que ça veut dire | Effet sur le prononcé |
|---|---|---|
| **Bloquante** | La fonction est inutilisable, ou une donnée est fausse | Empêche le prononcé |
| **Majeure** | La fonction marche, mais un contournement est nécessaire | Réserve, avec échéance |
| **Mineure** | Gêne, libellé, confort | Réserve |
| **Cosmétique** | N'affecte pas l'usage | Liste d'améliorations |

> La gravité décrit **l'effet sur l'utilisateur**, la priorité décrit **l'ordre
> de correction**. Les deux se séparent : un défaut cosmétique sur l'écran
> d'accueil de la direction peut être prioritaire sans être grave.

---

## 3. Ce qui est recetté

| Périmètre | Inclus | Commentaire |
|---|:--:|---|
| `« Epic E1 — … »` | `« ✔ »` | |
| `« Epic E2 — … »` | `« ✔ »` | |
| `« … »` | `« — »` | `« Hors périmètre de cette campagne : … »` |

**Cas joués :** séries `« Accès, Droits, … »` du
[catalogue](cas-de-tests.md) — `« n »` cas, dont `« n »` Must.

---

## 4. Prérequis, à cocher avant de commencer

| Point | Fait ? |
|---|:--:|
| STAGING est à jour de la version à recetter | `« ☐ »` |
| **Les migrations ont été appliquées sur la Supabase de la VM STAGING** | `« ☐ »` |
| Le jeu de données de recette est posé | `« ☐ »` |
| Les testeurs sont **étiquetés** sur le projet dans Project-Management | `« ☐ »` |
| Les cas de tests sont saisis dans l'espace Tests | `« ☐ »` |
| Les intégrations tierces sont dans l'état prévu (réel ou non configuré) | `« ☐ »` |
| La règle de sortie (§1) est lue et acceptée des deux parties | `« ☐ »` |

---

## 5. Résultats

| Série | Cas | OK | KO | Non joués | Remontées ouvertes |
|---|:--:|:--:|:--:|:--:|:--:|
| `« Accès »` | `« n »` | `« n »` | `« n »` | `« n »` | `« n »` |
| `« Droits »` | | | | | |
| **Total** | | | | | |

### 5.1 Défauts constatés

| # | Cas | Gravité | Description | Remontée | Statut | Échéance |
|---|---|:--:|---|---|:--:|---|
| 1 | `« CT-0NN »` | `« Majeure »` | `« … »` | `« REM-00NN »` | `« Ouvert »` | `« JJ/MM »` |

### 5.2 Cas non joués

| Cas | Pourquoi | Décision |
|---|---|---|
| `« CT-0NN »` | `« Prérequis absent : … »` | `« Rejoué le … / hors périmètre »` |

> Un cas non joué n'est **pas** un cas OK. Le compter comme tel est la manière la
> plus discrète de prononcer une recette sur un périmètre qu'on n'a pas vérifié.

---

## 6. Vérifications d'exploitation

<!-- COMMENT REMPLIR
  Ces lignes ne sont pas des cas de tests fonctionnels, et c'est pour ça qu'on
  les oublie. Elles se cochent une fois, en fin de campagne, et conditionnent la
  mise en production autant que le reste.
-->

| Point | Fait ? | Preuve |
|---|:--:|---|
| Sonde de santé : API **et** base au vert | `« ☐ »` | `« … »` |
| **Restauration réelle** d'une sauvegarde, éprouvée | `« ☐ »` | `« date, durée constatée »` |
| `docs/DEPLOIEMENT.md` rejoué par quelqu'un d'autre que son auteur | `« ☐ »` | `« qui, quand »` |
| Journaux lisibles, sans secret | `« ☐ »` | |
| Aucune vulnérabilité critique dans les dépendances | `« ☐ »` | `« rapport »` |
| Migrations recopiées **et poussées côté `Azure-Infra`** | `« ☐ »` | |
| Ports PROD alloués et vérifiés sans collision | `« ☐ »` | |
| Registre des traitements à jour | `« ☐ »` | |
| Guides utilisateur livrés | `« ☐ »` | |

---

## 7. Procès-verbal de recette

<!-- COMMENT REMPLIR
  Pour une prestation client, c'est LA page qui compte. Elle se détache et se
  signe. Pour un projet interne, elle vaut décision de mise en production.
-->

**Projet :** `« Nom »` — **Version :** `« v1.0.0 »`
**Campagne :** `« C1 »`, du `« JJ/MM »` au `« JJ/MM »`
**Environnement :** STAGING — `« url »`

**Résultat :** `« Recette PRONONCÉE / PRONONCÉE AVEC RÉSERVES / REFUSÉE »`

**Synthèse :** `« n »` cas joués, `« n »` OK, `« n »` KO.
Défauts bloquants ouverts : `« n »`.

**Réserves** — chacune avec son échéance :

| # | Réserve | Gravité | Échéance de correction |
|---|---|:--:|---|
| 1 | `« … »` | `« Mineure »` | `« JJ/MM »` |

**Ce que le prononcé autorise :** la mise en production de la version nommée
ci-dessus, **et d'aucune autre**. Toute reconstruction d'image invalide ce
procès-verbal : c'est la même image qui est promue de la recette vers la
production, jamais une image reconstruite.

| | Nom | Fonction | Date | Signature |
|---|---|---|---|---|
| **Pour la maîtrise d'ouvrage** | `« … »` | `« … »` | | |
| **Pour la maîtrise d'œuvre** | `« … »` | `« … »` | | |

---

## 8. Suites

| Action | Qui | Quand |
|---|---|---|
| `« Correction des réserves »` | `« … »` | `« … »` |
| `« Mise en production »` | `« … »` | `« … »` |
| `« Ouverture de la garantie »` | `« … »` | `« … »` |

Les corrections de réserves se suivent dans le
[plan d'actions](../pilotage/plan-actions.md), pas dans ce document : celui-ci
est daté et ne se met pas à jour.
