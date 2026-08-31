# Le backlog

Le backlog traduit les [exigences](../cadrage/exigences-fonctionnelles.md) en
**tranches livrables**. C'est le seul document que l'équipe de développement lit
tous les jours.

| Fichier | Ce que c'est |
|---|---|
| [`backlog.md`](backlog.md) | La trame, puis le backlog réel du projet |
| `backlog.csv` | Le même contenu, à plat — produit par `/generer-backlog`, pour l'import dans un outil |

`/generer-backlog` **écrase** `backlog.md` : la trame livrée avec le modèle est
un point de départ et un format de référence, pas un fichier à protéger. Ce
`README.md`, lui, survit.

---

## Ce qu'est une bonne story

**Une story décrit un changement pour quelqu'un, pas un morceau de logiciel.**
« En tant que gestionnaire, je veux filtrer les dossiers par échéance afin de
traiter d'abord ce qui sort cette semaine » est une story. « Ajouter un index sur
`date_echeance` » n'en est pas une : c'est une tâche, et sa place est dans le
[plan d'implémentation](../plans/).

Trois propriétés, et le reste suit :

1. **Verticale.** Elle traverse l'interface, l'API et la base. Découper par
   couche produit trois stories dont aucune ne se démontre.
2. **Démontrable.** On peut la montrer à quelqu'un à la fin du sprint. Si la
   démonstration exige d'ouvrir un terminal, c'est une tâche technique.
3. **Estimable.** Si personne ne sait l'estimer, c'est qu'il manque une réponse.
   La question va dans les
   [questions de cadrage](../cadrage/README.md), pas dans l'estimation.

---

## Les stories techniques

Certaines choses n'ont pas d'utilisateur et doivent pourtant être faites : poser
le schéma, brancher le SSO, ouvrir le pipeline. On les écrit en **stories
habilitantes**, avec le même niveau d'exigence sur les critères d'acceptation.

Elles portent le préfixe `UST-`. Deux règles :

- **Une story habilitante n'est jamais Must à elle seule.** Elle est Must parce
  qu'une story métier en dépend — et cette dépendance s'écrit.
- **Elle a des critères vérifiables**, comme les autres. « Le SSO est branché »
  n'est pas un critère ; « un compte du groupe se connecte et voit son nom dans
  l'en-tête, un compte hors groupe est refusé avec un message nommant la raison »
  en est un.

---

## Estimer

En **points**, pas en jours. Le point mesure la taille relative ; le jour
mesure une personne, un jour donné, et se périme.

| Points | Ce que ça représente |
|---|---|
| 1 | Un changement localisé, sans inconnue |
| 2 | Une story simple, un écran, une route |
| 3 | La story de référence de l'équipe |
| 5 | Plusieurs écrans ou une règle métier tordue |
| 8 | Grosse, mais on voit comment faire |
| 13 | **À découper.** Une story à 13 cache toujours deux stories et une inconnue |

La conversion points → jours-homme se fait **une seule fois**, dans le
[chiffrage](../cadrage/README.md), à partir d'une vélocité observée. Estimer
directement en jours revient à chiffrer chaque story avec l'optimisme du jour où
on l'a lue.

---

## Definition of Ready et Definition of Done

Elles sont dans [`qualite/definition-of-done.md`](../qualite/definition-of-done.md),
parce qu'elles concernent autant la qualité que le backlog. Une story qui n'est
pas *Ready* n'entre pas dans un sprint ; une story qui n'est pas *Done* ne se
compte pas dans la vélocité, même à 95 %.

---

## Le lien avec le reste

| Vers | Quoi |
|---|---|
| [Exigences](../cadrage/exigences-fonctionnelles.md) | Chaque story cite l'exigence qu'elle réalise. Sans ça, la traçabilité est impossible |
| [Traçabilité](../cadrage/tracabilite.md) | Le contrôle des orphelins, dans les deux sens |
| [Plans d'implémentation](../plans/) | Une story Must du MVP se planifie avant d'être codée (`/planifier-story`) |
| [Cas de tests](../qualite/cas-de-tests.md) | Chaque critère d'acceptation donne au moins un cas de test |
| [GitHub Project](../pilotage/plan-actions.md#3-github-project--lexécution) | Le backlog s'y publie avec `/publier-github-project` |
