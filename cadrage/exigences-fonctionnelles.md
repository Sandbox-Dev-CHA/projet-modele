# Exigences fonctionnelles — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Ce document est le PIVOT du projet : c'est lui que le backlog découpe en
  stories, lui que la matrice de traçabilité suit, lui que la recette vérifie.
  Une exigence absente d'ici ne sera ni développée, ni testée.

  Il se remplit à partir de la §3 du cahier des charges, en la détaillant. Il ne
  la contredit jamais : si l'écriture détaillée révèle une contradiction, c'est
  le CDC qu'on corrige, pas cette liste qu'on adapte en silence.

  Supprimer ce commentaire une fois le document rempli.
-->

Référence : [`cahier-des-charges.md` §3](cahier-des-charges.md#3-exigences-fonctionnelles).

---

## Comment lire une exigence

**Une exigence dit ce que le système doit faire, jamais comment il le fait.**
« Le système envoie un courriel de rappel » est une exigence ; « le système
appelle l'API Graph pour envoyer un courriel » est une décision d'architecture,
et sa place est dans `docs/ARCHITECTURE.md`. Mélanger les deux fige une solution
avant d'avoir compris le besoin, et rend l'exigence infalsifiable le jour où l'on
change de moyen.

**Une exigence est vérifiable ou n'est pas une exigence.** Si l'on ne peut pas
écrire le test qui la met en défaut, elle est mal écrite. « L'interface est
ergonomique » ne se teste pas ; « toute action destructive demande une
confirmation nommant l'objet supprimé » se teste.

### Identification

`EF-NN` — numérotation continue, **jamais réattribuée**. Une exigence
abandonnée garde son numéro et passe au statut *Abandonnée* : sa référence a déjà
circulé en réunion, en commit et en recette. Un numéro recyclé fait dire à un
ancien document autre chose que ce qu'il disait.

### Priorité MoSCoW

| Priorité | Ce que ça veut dire | Conséquence |
|---|---|---|
| **Must** | Sans elle, le projet ne sert à rien | Dans le périmètre engageant, dans le MVP |
| **Should** | Importante, contournable une version | Livrée si le budget tient |
| **Could** | Confort, valeur réelle mais différable | Première coupe en cas de tension |
| **Won't** | Explicitement hors de cette version | Écrite pour qu'on cesse d'en reparler |

Une exigence **Must** qui n'est pas dans le MVP est une contradiction : soit elle
n'est pas Must, soit le MVP est mal découpé. La
[matrice de traçabilité](tracabilite.md) la fait ressortir.

---

## Vue d'ensemble

| # | Exigence | Domaine | Profils | Priorité | Statut |
|---|---|---|---|:--:|:--:|
| EF-01 | `« … »` | `« … »` | `« … »` | Must | `« Proposée / Validée / Abandonnée »` |
| EF-02 | | | | | |
| EF-03 | | | | | |

**Répartition** — Must : `« n »` · Should : `« n »` · Could : `« n »` ·
Won't : `« n »`

---

## Détail des exigences

<!-- COMMENT REMPLIR
  Dupliquer le bloc ci-dessous par exigence. Ne pas détailler les « Won't » :
  une ligne dans le tableau de vue d'ensemble suffit, avec la raison.

  Les règles de gestion sont la partie la plus importante et la plus souvent
  bâclée. C'est là que se cachent les arbitrages qui feront les tickets.
-->

### EF-01 — « Intitulé court, à l'infinitif ou au présent »

| | |
|---|---|
| **Domaine** | `« … »` |
| **Priorité** | `« Must »` |
| **Statut** | `« Proposée »` |
| **Profils concernés** | `« … »` |
| **Origine** | `« CDC §3, F1 »` ou `« atelier du JJ/MM »` |
| **Dépend de** | `« EF-NN, ou aucune »` |

**Ce que le système doit faire**

`« Une à trois phrases. Le sujet est le système ou l'utilisateur, jamais "on". »`

**Règles de gestion**

| # | Règle | Ce qui se passe si elle n'est pas respectée |
|---|---|---|
| R1 | `« … »` | `« Le message de refus exact. »` |
| R2 | | |

**Données manipulées**

| Donnée | Obligatoire ? | Format / valeurs possibles | Saisie ou calculée |
|---|:--:|---|---|
| `« … »` | `« oui/non »` | `« … »` | `« saisie / calculée »` |

> **Une valeur calculée ne se saisit jamais.** Un total, un avancement, un statut
> dérivé : s'ils sont calculés, ils n'ont aucune porte d'écriture. Sinon la
> valeur saisie contredit la valeur calculée et plus personne ne sait laquelle
> croire.

**Cycle de vie**, s'il y en a un

```mermaid
stateDiagram-v2
  [*] --> Brouillon
  Brouillon --> Soumis : « qui, et à quelle condition »
  Soumis --> Validé : « … »
  Soumis --> Brouillon : « refus, avec motif »
  Validé --> [*]
```

`« Les transitions interdites, et pourquoi elles le sont. »`

**Cas limites et refus**

| Situation | Comportement attendu | Message |
|---|---|---|
| `« … »` | `« … »` | `« … »` |

> **Un refus s'explique.** Le message dit ce qui bloque **et** ce qu'il faut
> corriger. « Validation impossible » n'aide personne.

**Ce que cette exigence ne couvre pas**

`« La limite explicite, pour éviter que la story déborde. »`

---

### EF-02 — « … »

`« Dupliquer le bloc ci-dessus. »`

---

## Exigences écartées

| # | Exigence | Pourquoi elle est écartée | Reconsidérée quand ? |
|---|---|---|---|
| EF-NN | `« … »` | `« … »` | `« jamais / v2 / si X »` |

---

## Journal des modifications

<!-- COMMENT REMPLIR
  Une exigence qui change après le début du développement a un coût. Le tracer
  n'est pas de la bureaucratie : c'est ce qui permet, en fin de projet,
  d'expliquer un écart de charge autrement que par « ça a dérapé ».
-->

| Date | Exigence | Ce qui change | Demandé par | Impact charge |
|---|---|---|---|---|
| `« JJ/MM »` | `« EF-NN »` | `« … »` | `« … »` | `« … j-h »` |
