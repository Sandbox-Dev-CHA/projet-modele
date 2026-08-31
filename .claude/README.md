# L'outillage de cadrage, dans le dépôt

Ce dossier embarque les **agents** et les **commandes** qui produisent les
livrables du [parcours projet](../cadrage/README.md). Ils sont versionnés avec le
dépôt : toute l'équipe en dispose, et une amélioration se relit en pull request
comme le reste.

> Ce sont des **outils d'aide à la rédaction**, pas des auteurs. Chaque livrable
> produit se relit, se corrige et s'assume par une personne nommée. Un agent qui
> comble une lacune plutôt que de la signaler est exactement ce que le parcours
> cherche à éviter — c'est pourquoi ils sont écrits pour rendre les lacunes
> visibles, et pas pour les remplir.

---

## Les commandes

| Commande | Ce qu'elle produit | Où |
|---|---|---|
| `/cadrer-projet <cdc>` | **Toute la chaîne** : compréhension → backlog → architecture → plans | `cadrage/`, `backlog/`, `docs/`, `plans/` |
| `/analyser-cdc <cdc>` | Le dossier de compréhension projet | `cadrage/comprehension.md` |
| `/completer-cdc <cdc>` | Le CDC complété, à partir de réponses obtenues | `cadrage/` |
| `/generer-backlog` | Epics, user stories, critères Gherkin, MoSCoW | `backlog/` |
| `/proposer-archi` | L'architecture et la documentation technique | `docs/` |
| `/planifier-story <US>` | Le plan d'implémentation d'une story | `plans/` |
| `/chiffrer` | Charge, TCO, planning, roadmap, GANTT | `chiffrage/` |
| `/audit-rgpd` | La note RGPD prête pour le DPO | `conformite/` |
| `/generer-aipd` | L'AIPD selon la méthode CNIL | `conformite/aipd.md` |
| `/generer-infra` | Compose, nginx, CI, `.env`, ports sans collision | `infra/` |
| `/publier-github-project` | Le GitHub Project alimenté depuis le backlog | GitHub |
| `/verifier-cadrage` | Le contrôle de cohérence et l'avis go / no-go | rapport |
| `/rapport-copil` | Le compte rendu de comité, depuis l'état réel | `pilotage/` |

---

## Les agents

Ils ne s'appellent pas directement : les commandes leur délèguent le travail.

`cdc-analyst` · `cdc-redacteur` · `cdc-backlog` · `cdc-architecte` ·
`cdc-story-plan` · `chiffrage` · `rgpd-dpo` · `aipd` · `infra-azure` ·
`github-project` · `cadrage-qa` · `comite-projet`

---

## Deux points de vigilance

**Les commandes écrivent dans le dépôt courant.** `/generer-backlog` écrase
`backlog/backlog.md` ; `/cadrer-projet` écrit dans quatre dossiers. Les trames
livrées avec le modèle sont des points de départ, pas des fichiers à protéger —
les `README.md` de méthode, eux, survivent à toutes les générations.

**Deux agents agissent réellement à l'extérieur** : `github-project` crée des
issues et un projet sur GitHub, `infra-azure` **conçoit** des artefacts
d'infrastructure sans jamais toucher aux VM. Les deux passent par une
prévisualisation et une confirmation.

---

## Faire évoluer un agent

Une correction utile à tous les projets se remonte au modèle par **pull
request**, jamais dans le seul dépôt dérivé — voir
[`docs/EVOLUTION-DU-MODELE.md`](../docs/EVOLUTION-DU-MODELE.md).

Une commande qui appelle un script du dépôt le fait en **chemin relatif** —
`outils/convertir-docx.ps1`, pas un chemin de poste. Un chemin absolu fonctionne
chez son auteur et nulle part ailleurs.

`launch.json` de ce dossier n'a rien à voir avec les agents : il décrit comment
lancer l'application pour la prévisualiser.
