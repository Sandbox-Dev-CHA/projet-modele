# Journal des décisions — « Nom du projet »

Les décisions **structurantes** du projet, dans l'ordre où elles ont été prises,
avec ce qu'on a écarté et pourquoi.

---

## À quoi ça sert, et quand ne pas s'en servir

La charte documentaire pose une règle : **une décision s'écrit là où elle
s'applique.** Un arbitrage sur le schéma va dans l'en-tête de la migration, un
arbitrage sur un droit dans le fichier de règles partagé. Un document séparé se
périme ; un commentaire au bon endroit se relit.

Ce journal est l'**exception**, pour les décisions qui n'ont pas de « bon
endroit » :

| On écrit ici | On écrit ailleurs |
|---|---|
| Le choix d'une bibliothèque, et celles écartées | Un arbitrage sur le schéma → en-tête de migration |
| Un écart assumé au socle du groupe | Un arbitrage sur un droit → `packages/shared` |
| Une limite fonctionnelle décidée | Un piège de développement → `CLAUDE.md` |
| Un choix d'intégration entre deux systèmes | Une décision de séance → compte rendu de comité |
| Le renoncement à une exigence | Une décision d'architecture détaillée → `docs/ARCHITECTURE.md` |

**Le test :** si quelqu'un peut retomber sur la décision en lisant le code
concerné, elle n'a rien à faire ici. Si elle ne se voit nulle part et qu'on la
rejouera dans six mois, elle y a sa place.

---

## Comment écrire une entrée

Quatre paragraphes, jamais plus d'une page. Ce qui compte est **ce qu'on a
écarté** : une décision sans alternative écrite ressemble, un an plus tard, à une
évidence — et on la rejoue sans savoir qu'elle avait été pesée.

Une décision ne se réécrit pas. Quand on change d'avis, on ajoute une entrée qui
**remplace** la précédente et la marque *Remplacée par DEC-NNN*. L'histoire des
avis successifs vaut souvent plus que l'avis en cours.

---

## Index

| # | Date | Décision | Statut |
|---|---|---|---|
| DEC-001 | `« JJ/MM/AAAA »` | `« … »` | `« Active »` |
| DEC-002 | | | |

**Statuts** : Active · Remplacée par DEC-NNN · Abandonnée.

---

## DEC-001 — « Intitulé : la décision, pas le sujet »

<!-- COMMENT REMPLIR
  L'intitulé dit la décision : « Stocker les pièces jointes hors de la base »,
  pas « Stockage des pièces jointes ». On doit pouvoir lire l'index et savoir ce
  qui a été décidé sans ouvrir l'entrée.
-->

| | |
|---|---|
| **Date** | `« JJ/MM/AAAA »` |
| **Prise par** | `« Nom(s) »` |
| **Statut** | `« Active »` |
| **Concerne** | `« EF-NN / ENF-NN / le socle »` |

**Le problème**

`« Ce qu'il fallait trancher, et ce qui rendait le choix non évident. Une
décision dont le problème tient en une phrase banale n'avait pas besoin d'être
écrite. »`

**Ce qu'on a décidé**

`« La décision, en une ou deux phrases, à l'affirmative. »`

**Ce qu'on a écarté, et pourquoi**

| Option | Pourquoi écartée |
|---|---|
| `« … »` | `« … »` |
| `« … »` | `« … »` |

**Ce que ça coûte**

`« Toute décision a un revers. L'écrire évite qu'on redécouvre le revers en le
prenant pour une erreur — et qu'on rejoue la décision pour cette raison. »`

---

## DEC-002 — « … »

`« Dupliquer le bloc ci-dessus. »`

---

## Écarts assumés au socle du groupe

<!-- COMMENT REMPLIR
  Cette section est le pendant de la dernière section du CLAUDE.md. Toute
  dérogation à docs/STACK.md y figure, avec sa raison et son échéance de
  résorption si elle en a une.

  Supprimer la section si le projet suit le socle sans écart.
-->

| # | Écart | Raison | Décidé par | Le | Résorbé quand ? |
|---|---|---|---|---|---|
| `« DEC-00N »` | `« … »` | `« … »` | `« … »` | `« JJ/MM »` | `« jamais / v2 / … »` |

Un écart expliqué est une décision ; un écart silencieux est une dette que le
suivant paiera — sans savoir qu'elle en était une.
