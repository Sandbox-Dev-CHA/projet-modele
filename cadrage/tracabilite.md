# Matrice de traçabilité — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Ce document répond à trois questions, et à rien d'autre :

    1. Cette exigence sera-t-elle livrée ?      (exigence → story)
    2. Cette story sera-t-elle vérifiée ?        (story → cas de test)
    3. Ce qu'on a développé, l'a-t-on demandé ?  (story → exigence)

  La troisième est celle qu'on oublie. Une story sans exigence d'origine est
  soit un besoin non écrit — à remonter dans les exigences — soit du travail que
  personne n'a demandé.

  La commande /verifier-cadrage remplit et contrôle ce tableau automatiquement.

  Supprimer ce commentaire une fois le document rempli.
-->

Produit et contrôlé par `/verifier-cadrage`. Se relit avant chaque jalon.

---

## 1. Exigence → story → test

| Exigence | Priorité | Story | Critères | Cas de tests | Plan | Statut | Livré en |
|---|:--:|---|:--:|---|:--:|:--:|---|
| `« EF-01 »` | Must | `« US-003 »` | `« 4 »` | `« CT-012, CT-013 »` | `« ✅ »` | `« Développé »` | `« v1.0 »` |
| `« EF-02 »` | Must | | | | | | |
| `« ENF-20 »` | Must | | | | | | |

**Statuts** : Non couverte · Planifiée · En cours · Développée · **Recettée**.
Seul *Recettée* signifie que quelqu'un l'a vérifiée.

---

## 2. Les quatre alertes

<!-- COMMENT REMPLIR
  Ces quatre tableaux DOIVENT être vides avant de franchir un jalon de livraison.
  S'ils ne le sont pas, chaque ligne restante porte une décision explicite, prise
  et écrite — pas un oubli.
-->

### 2.1 Exigences orphelines — aucune story ne les porte

| Exigence | Priorité | Décision |
|---|:--:|---|
| `« EF-NN »` | `« Must »` | `« … »` |

> Une exigence **Must** orpheline est bloquante. Sans décision écrite, elle ne
> sera pas livrée, et personne ne s'en apercevra avant la recette.

### 2.2 Stories orphelines — aucune exigence ne les justifie

| Story | D'où elle vient | Décision |
|---|---|---|
| `« US-NNN »` | `« … »` | `« Remonter l'exigence / abandonner la story »` |

> Deux cas seulement : un besoin réel qui n'a jamais été écrit — alors on écrit
> l'exigence — ou du travail que personne n'a demandé. Il n'y a pas de troisième
> cas.

### 2.3 Critères sans cas de test

| Story | Critère | Décision |
|---|---|---|
| `« US-NNN »` | `« Étant donné… »` | `« … »` |

### 2.4 Cas de tests sans critère d'origine

| Cas de test | Décision |
|---|---|
| `« CT-NNN »` | `« Rattacher / supprimer »` |

---

## 3. Couverture, en un coup d'œil

| | Total | Couvertes par une story | Avec critères | Avec cas de test | Recettées |
|---|:--:|:--:|:--:|:--:|:--:|
| Exigences fonctionnelles **Must** | `« n »` | `« n »` | `« n »` | `« n »` | `« n »` |
| Exigences fonctionnelles **Should** | | | | | |
| Exigences non fonctionnelles **Must** | | | | | |
| **Total** | | | | | |

**Règle de sortie de cadrage :** 100 % des exigences **Must**, fonctionnelles et
non fonctionnelles, couvertes par une story portant au moins un critère
d'acceptation. En deçà, le développement démarre sur un périmètre qu'on ne
connaît pas.

---

## 4. Couverture des exigences non fonctionnelles

<!-- COMMENT REMPLIR
  Les ENF se couvrent rarement par une story. Elles se couvrent par une décision
  d'architecture, un réglage d'infrastructure ou une étape de CI. Ce tableau
  existe pour qu'elles ne disparaissent pas du contrôle sous prétexte qu'elles
  n'entrent pas dans le format « En tant que… ».
-->

| Exigence | Couverte par | Vérifiée comment | Preuve |
|---|---|---|---|
| `« ENF-21 »` (autorisation côté API) | `« garde de rôle, plugins/auth.ts »` | `« test d'intégration du refus »` | `« test/socle.test.ts »` |
| `« ENF-45 »` (accessibilité) | `« axe-core en CI »` | `« job e2e »` | `« rapport Playwright »` |
| `« ENF-16 »` (restauration éprouvée) | `« runbook »` | `« restauration réelle avant mise en service »` | `« cahier de recette, ligne … »` |
| `« … »` | | | |

> Une ENF « couverte par l'architecture » sans preuve nommée n'est pas couverte :
> elle est supposée. La colonne **Preuve** est celle qui compte.

---

## 5. Ce que ce document ne dit pas

Il ne dit pas si le travail est **bien** fait — c'est le rôle de la revue de code
et de la recette. Il dit seulement que rien n'a été **perdu en route** entre ce
qui a été demandé et ce qui a été vérifié.

C'est peu, et c'est exactement ce qui manque quand une exigence Must sort en
recette et que personne ne sait à quel moment elle a disparu.
