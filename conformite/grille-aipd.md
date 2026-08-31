# Faut-il une analyse d'impact ? — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Cette grille ne fait pas l'AIPD : elle dit s'il en faut une, et garde la trace
  du raisonnement. Dix minutes au cadrage.

  Elle se remplit AVANT le développement. Une AIPD découverte nécessaire au
  moment de livrer bloque la mise en production de plusieurs semaines — et
  personne n'a jamais gagné cet arbitrage en plaidant l'urgence.

  L'AIPD elle-même, si elle est requise, se rédige avec /generer-aipd dans
  conformite/aipd.md, puis se fait relire par le DPO.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Rempli le** | `« JJ/MM/AAAA »` par `« Nom »` |
| **Fiche de traitement** | [`registre-des-traitements.md`](registre-des-traitements.md) |
| **Avis du DPO** | `« JJ/MM/AAAA — ou : en attente »` |

---

## 1. Question préalable

**Le projet traite-t-il des données à caractère personnel ?**

`« oui / non »`

**Si non**, cette grille s'arrête ici. Écrire en une ligne **pourquoi** aucune
donnée personnelle n'est traitée — un identifiant de connexion, un nom de
fichier déposé ou un journal d'accès en sont, et c'est presque toujours par là
que la réponse « non » se révèle fausse :

`« … »`

---

## 2. Les cas où une AIPD est obligatoire d'office

| Cas | Applicable ? |
|---|:--:|
| Évaluation ou notation systématique, y compris profilage | `« ☐ »` |
| Décision automatisée produisant un effet juridique ou significatif | `« ☐ »` |
| Surveillance systématique d'une zone accessible au public | `« ☐ »` |
| Données sensibles (art. 9) ou relatives à des infractions (art. 10) **à grande échelle** | `« ☐ »` |
| Croisement ou combinaison d'ensembles de données de finalités différentes | `« ☐ »` |
| Données de personnes vulnérables (mineurs, patients, salariés en situation de dépendance) | `« ☐ »` |
| Usage innovant d'une technologie nouvelle | `« ☐ »` |
| Le traitement empêche l'exercice d'un droit ou l'accès à un service | `« ☐ »` |
| Transfert de données hors Union européenne | `« ☐ »` |

**Une seule case cochée dans ce tableau et l'AIPD est requise.** On peut arrêter
la grille ici.

> La liste des traitements dispensés d'AIPD publiée par la CNIL peut s'appliquer
> à certains traitements RH ou de gestion courante. C'est au DPO de l'invoquer,
> pas au projet : le noter en §5 et lui poser la question.

---

## 3. Les neuf critères, si aucune case ci-dessus n'est cochée

| # | Critère | Présent ? | Pourquoi |
|---|---|:--:|---|
| 1 | Évaluation ou scoring | `« ☐ »` | `« … »` |
| 2 | Décision automatisée avec effet | `« ☐ »` | |
| 3 | Surveillance systématique | `« ☐ »` | |
| 4 | Données sensibles ou hautement personnelles | `« ☐ »` | |
| 5 | Traitement à grande échelle | `« ☐ »` | |
| 6 | Croisement de données | `« ☐ »` | |
| 7 | Personnes vulnérables | `« ☐ »` | |
| 8 | Technologie innovante | `« ☐ »` | |
| 9 | Blocage d'un droit ou d'un service | `« ☐ »` | |

**Total :** `« n »` critère(s).

| Total | Conclusion |
|---|---|
| **0** | Pas d'AIPD. La justification ci-dessous suffit |
| **1** | Zone grise — **poser la question au DPO**, ne pas trancher seul |
| **2 ou plus** | AIPD requise |

---

## 4. Conclusion

**Verdict :** `« AIPD requise / AIPD non requise / à trancher par le DPO »`

**Justification en trois lignes maximum :**

`« … »`

**Si AIPD requise :**

| | |
|---|---|
| Document | `conformite/aipd.md` — produit par `/generer-aipd` |
| Rédacteur | `« … »` |
| Échéance | `« … — avant le jalon … »` |
| Jalon bloqué tant qu'elle n'est pas rendue | `« mise en production »` |

**Si AIPD non requise :** cette page est la trace de la décision. Elle est
**datée volontairement** et ne se rafraîchit pas : c'est une preuve à un instant
donné. Si le traitement change — nouvelle donnée, nouvelle finalité, changement
d'échelle — on en écrit une nouvelle, on ne corrige pas celle-ci.

---

## 5. Questions posées au DPO

| # | Question | Posée le | Réponse | Le |
|---|---|---|---|---|
| 1 | `« … »` | `« JJ/MM »` | `« … »` | `« JJ/MM »` |

---

## 6. Ce qui déclenche une nouvelle grille

Cocher, au fil du projet, ce qui survient — chaque ligne cochée impose de
recommencer cette grille :

| Événement | Survenu ? |
|---|:--:|
| Une catégorie de données nouvelle est collectée | `« ☐ »` |
| Une finalité nouvelle apparaît | `« ☐ »` |
| Le volume ou le nombre de personnes change d'ordre de grandeur | `« ☐ »` |
| Un destinataire externe s'ajoute | `« ☐ »` |
| Des données sortent de l'Union européenne | `« ☐ »` |
| Le projet passe du parcours allégé au parcours complet | `« ☐ »` |
