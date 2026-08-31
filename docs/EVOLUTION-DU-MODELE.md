# Faire évoluer le modèle

Ce document ne concerne **pas** les projets dérivés : il concerne
`ITS-53/Projet-Modele` lui-même. Un projet dérivé le lit une seule fois, pour
savoir comment récupérer une amélioration.

---

## 1. Le principe

Une convention qui change, un piège qui se répète d'un projet à l'autre : ça
s'écrit **ici**, pas dans chaque dépôt dérivé. Une pull request sur ce dépôt
profite à tous les projets suivants.

Le corollaire : ce modèle ne contient **que ce qui vaut pour tout le monde.** Ce
qui n'est vrai que d'un projet appartient à son dépôt.

---

## 2. Versionnage

Le modèle porte un numéro de version dans [`.modele-version`](../.modele-version),
au format `MAJEUR.MINEUR.CORRECTIF`.

| Incrément | Quand | Effet sur les projets dérivés |
|---|---|---|
| **MAJEUR** | Une convention change de sens, ou un fichier obligatoire disparaît | Report **à évaluer**, projet par projet |
| **MINEUR** | Un document, une trame, un outil s'ajoute | Report **recommandé** |
| **CORRECTIF** | Correction, précision, coquille | Report **facultatif** |

`outils/initialiser.mjs` **inscrit la version dans le projet dérivé** au moment
de la dérivation. C'est ce qui permet, un an plus tard, de savoir de quoi on est
parti — sans cette trace, un report se fait à l'aveugle ou ne se fait pas.

Le journal est dans [`CHANGELOG.md`](../CHANGELOG.md).

---

## 3. Proposer une évolution

| # | Étape |
|---|---|
| 1 | Ouvrir une **pull request** sur `ITS-53/Projet-Modele` |
| 2 | Dire dans la description **quel projet a rencontré le problème**, et ce qu'il a coûté |
| 3 | Vérifier que le changement vaut pour **tous** les projets, pas seulement pour le sien |
| 4 | Mettre à jour `CHANGELOG.md` et `.modele-version` |
| 5 | Si la convention change : mettre à jour `CLAUDE.md`, `docs/STACK.md` et le `README.md` **dans la même PR** |

**Le point 2 n'est pas une formalité.** Une convention justifiée par un incident
réel se respecte ; une convention justifiée par une préférence se contourne. Les
règles du `CLAUDE.md` qui tiennent sont celles dont on peut raconter l'histoire.

**Le point 3 est le filtre.** Le réflexe naturel est de remonter au modèle ce qui
a été utile une fois. Trois questions pour trancher : est-ce que le projet
suivant en aura besoin ? est-ce que son absence coûterait quelque chose ? est-ce
que ça vaut la peine d'être lu par tous ceux qui dériveront le modèle ? Trois
« non » et ça reste dans le projet.

---

## 4. Reporter une évolution dans un projet existant

Il n'y a **pas** de mécanisme automatique, et c'est délibéré : le modèle produit
un dépôt neuf à l'historique vierge, pas une dépendance. Un projet en cours ne
subit donc jamais une évolution du socle.

Le report se fait à la main, et ne prend que quelques minutes :

```bash
# Depuis le projet dérivé
git remote add modele https://github.com/ITS-53/Projet-Modele.git
git fetch modele

# Ce qui a changé depuis la version dont on est parti
cat .modele-version
git log --oneline v1.0.0..modele/main -- CLAUDE.md docs/ cadrage/ qualite/

# Reprendre un fichier précis
git checkout modele/main -- docs/STACK.md
```

Puis mettre à jour `.modele-version` dans le projet, pour que le report suivant
parte du bon point.

**Ce qu'on reporte presque toujours** — les documents normatifs qui ne portent
aucun contenu de projet : `docs/STACK.md`, `docs/CHARTE-DOCUMENTAIRE.md`,
`qualite/definition-of-done.md`, les `README.md` de méthode.

**Ce qu'on ne reporte jamais** — les trames déjà remplies. Écraser un cahier des
charges rempli par sa trame vierge est le seul vrai risque de cette manœuvre.
Reprendre fichier par fichier, jamais un dossier entier.

---

## 5. Quand un projet dérivé s'écarte

Un projet peut diverger : autre base, autre cadence, document en moins. Cela
s'écrit dans la section **« Écarts assumés au socle »** de son `CLAUDE.md`, avec
la raison — voir [`STACK.md` §5](STACK.md#5-déroger).

Si le même écart apparaît sur **trois projets**, ce n'est plus un écart : c'est
que le modèle a tort. Il devient alors une pull request sur ce dépôt.
