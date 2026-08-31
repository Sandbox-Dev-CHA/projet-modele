# Backlog — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Ce fichier est ÉCRASÉ par /generer-backlog. La trame ci-dessous fixe le format
  attendu : elle sert de référence quand on écrit à la main, et de gabarit à
  l'agent. Le mode d'emploi, lui, vit dans README.md et survit à la génération.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Version** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Source** | [`cadrage/exigences-fonctionnelles.md`](../cadrage/exigences-fonctionnelles.md) |
| **Vélocité retenue** | `« n points / sprint »` — `« observée / hypothèse »` |
| **Durée de sprint** | `« 2 semaines »` |

---

## 1. Synthèse

| | Epics | Stories | Points | Sprints estimés |
|---|:--:|:--:|:--:|:--:|
| **Must** (MVP) | `« n »` | `« n »` | `« n »` | `« n »` |
| Should | | | | |
| Could | | | | |
| Won't | | — | — | — |
| **Total** | | | | |

**Périmètre du MVP :** `« Les epics et stories qui le composent, nommés. »`

---

## 2. Epics

| # | Epic | Ce qu'il apporte | Exigences couvertes | Stories | Points | Priorité |
|---|---|---|---|:--:|:--:|:--:|
| E1 | `« … »` | `« … »` | `« EF-01, EF-02 »` | `« n »` | `« n »` | Must |
| E2 | | | | | | |

---

## 3. Ordre de réalisation

<!-- COMMENT REMPLIR
  L'ordre suit les DÉPENDANCES, pas la priorité. Une story Could dont trois
  stories Must dépendent se fait en premier. Un graphe Mermaid rend les cycles
  visibles — et un cycle de dépendances est toujours une erreur de découpage.
-->

```mermaid
flowchart LR
  UST001["UST-001 « socle »"] --> US003["US-003 « … »"]
  US003 --> US007["US-007 « … »"]
```

| Vague | Stories | Pourquoi maintenant |
|---|---|---|
| 1 | `« UST-001, UST-002 »` | `« Rien ne peut être démontré avant. »` |
| 2 | `« US-003, US-004 »` | `« … »` |

---

## 4. Stories

<!-- COMMENT REMPLIR
  Dupliquer le bloc ci-dessous. Les critères d'acceptation s'écrivent en Gherkin
  (Étant donné / Quand / Alors) parce que cette forme oblige à nommer l'état de
  départ — et c'est presque toujours l'état de départ qui manque quand un défaut
  n'est pas reproductible.

  Toujours au moins un critère de REFUS. Une story qui ne décrit que le chemin
  heureux produit une fonctionnalité qui n'a jamais été essayée de travers.
-->

### US-001 — « Intitulé, du point de vue de l'utilisateur »

| | |
|---|---|
| **Epic** | `« E1 »` |
| **Priorité** | `« Must »` |
| **Estimation** | `« 3 points »` |
| **Exigences** | `« EF-01 »` |
| **Dépend de** | `« UST-001 »` |
| **Profils** | `« … »` |

> **En tant que** `« profil »`
> **je veux** `« l'action »`
> **afin de** `« le bénéfice — pas la reformulation de l'action »`

**Critères d'acceptation**

```gherkin
Scénario : « le cas nominal »
  Étant donné « l'état de départ, précis »
  Quand « l'action »
  Alors « le résultat observable »
  Et « l'effet de bord attendu »

Scénario : « le refus »
  Étant donné « l'état qui interdit l'action »
  Quand « l'action »
  Alors « le refus est signifié »
  Et « le message dit ce qui bloque ET ce qu'il faut corriger »

Scénario : « le droit »
  Étant donné « un utilisateur de profil X »
  Quand « il tente l'action »
  Alors « l'API répond 403 »
  Et « l'action n'a pas été effectuée »
```

**Hors de cette story**

`« La limite explicite. C'est ce qui empêche la story de gonfler en cours de
route sans que personne ne s'en aperçoive. »`

**Notes**

`« Arbitrages, questions ouvertes, dette assumée. »`

---

### US-002 — « … »

`« Dupliquer le bloc ci-dessus. »`

---

## 5. Stories habilitantes

<!-- COMMENT REMPLIR
  Préfixe UST-. Mêmes exigences de critères que les autres : « le SSO est
  branché » n'est pas un critère, c'est une intention.
-->

### UST-001 — « Poser le schéma et le rôle applicatif »

| | |
|---|---|
| **Priorité** | `« Must »` — parce que `« US-003 »` en dépend |
| **Estimation** | `« 2 points »` |
| **Exigences** | `« ENF-24 »` |

**Critères d'acceptation**

```gherkin
Scénario : « le schéma est isolé »
  Étant donné une base vierge
  Quand on applique les migrations
  Alors le schéma « nom_du_schema » existe
  Et le rôle applicatif n'a aucun droit hors de ce schéma
```

---

## 6. Stories écartées (Won't)

| # | Story | Pourquoi | Reconsidérée quand ? |
|---|---|---|---|
| `« US-NNN »` | `« … »` | `« … »` | `« … »` |

> Une story *Won't* écrite est une discussion qu'on n'aura pas trois fois. C'est
> la section la plus rentable de ce document.

---

## 7. Journal

| Date | Ce qui change | Pourquoi | Impact points |
|---|---|---|---|
| `« JJ/MM »` | `« … »` | `« … »` | `« + n »` |
