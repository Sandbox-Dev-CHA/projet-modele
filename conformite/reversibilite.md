# Réversibilité — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  La réversibilité s'écrit AU CADRAGE, jamais à la fin. Écrite au cadrage, elle
  coûte une route d'export et une page de documentation. Écrite à la fin, elle
  coûte un projet de reprise — mené par une équipe qui n'a plus le budget et
  plus l'envie.

  Elle vaut aussi pour les projets internes : « on garde tout, c'est chez nous »
  ne dit pas comment on récupère les données le jour où l'application est
  remplacée. Et une application est toujours remplacée.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Version** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Propriétaire des données** | `« Entité »` |
| **Nature du projet** | `« interne / prestation client »` |

---

## 1. À qui appartient quoi

| Élément | Propriétaire | Ce qu'il devient si le service s'arrête |
|---|---|---|
| Les données métier saisies | `« … »` | `« exportées puis supprimées »` |
| Les documents déposés | `« … »` | `« … »` |
| Les journaux et la piste d'audit | `« … »` | `« … »` |
| Le code de l'application | `« … »` | `« … »` |
| Le socle, le design system, l'outillage | Le groupe | `« restent propriété du groupe »` |
| Les composants tiers | Leurs éditeurs | `« selon leurs licences — liste en annexe »` |

---

## 2. Ce qu'on est capable d'exporter

| Objet métier | Format | Contenu | Complet ? | Comment |
|---|---|---|:--:|---|
| `« … »` | `« CSV »` | `« toutes les colonnes, identifiants compris »` | `« oui »` | `« GET /api/…/export.csv »` |
| Documents joints | `« fichiers d'origine »` | `« avec leur rattachement »` | | `« … »` |
| Base complète | `« dump SQL du schéma »` | `« … »` | `« oui »` | `« procédure … »` |

**Les identifiants techniques font partie de l'export.** Sans eux, les
rattachements entre objets sont perdus et l'export devient une liste de lignes
qu'on ne peut plus recomposer. C'est l'erreur la plus fréquente, et elle ne se
voit qu'au moment de réimporter.

**Ce qui n'est PAS exportable, et pourquoi :**

| Élément | Pourquoi |
|---|---|
| `« … »` | `« … »` |

---

## 3. Les délais

| Situation | Délai | Qui produit l'export |
|---|---|---|
| Demande ponctuelle en cours de vie | `« N jours ouvrés »` | `« … »` |
| Fin de contrat ou arrêt du service | `« N jours ouvrés »` | `« … »` |
| Demande d'une personne sur ses propres données (RGPD) | `« 1 mois »` | `« … »` |

---

## 4. Comprendre l'export sans nous

<!-- COMMENT REMPLIR
  Un export sans documentation est un fichier. Cette section est ce qui en fait
  une donnée reprenable par quelqu'un d'autre.
-->

| Livré avec l'export | Où |
|---|---|
| Le modèle de données, tables et relations | `« docs/ARCHITECTURE.md »` |
| Le sens des codes et énumérations | `« packages/shared/src/… »` |
| Les règles de calcul des valeurs calculées | `« … »` |
| Les cycles de vie et leurs transitions | `« … »` |
| Le dictionnaire des colonnes | `« … »` |

> **Les valeurs calculées ne s'exportent pas telles quelles sans leur règle.** Un
> total, un avancement ou un statut dérivé sont vrais à la date de l'export ; sans
> la règle qui les produit, le repreneur ne peut ni les vérifier, ni les
> recalculer, ni savoir s'il doit les reprendre ou les recalculer.

---

## 5. La sortie, étape par étape

| # | Étape | Qui | Délai |
|---|---|---|---|
| 1 | Demande formelle de réversibilité | `« … »` | — |
| 2 | Export complet produit et remis | `« … »` | `« … »` |
| 3 | Documentation du modèle remise | `« … »` | `« … »` |
| 4 | Vérification de l'export par le destinataire | `« … »` | `« … »` |
| 5 | Période de double accès, s'il y en a une | `« … »` | `« … »` |
| 6 | Arrêt du service | `« … »` | `« … »` |
| 7 | **Suppression des données, sur les deux VM** | `« … »` | `« … »` |
| 8 | Attestation de suppression | `« … »` | `« … »` |

> L'étape 7 se fait **des deux côtés** : STAGING et PROD ont chacune leur
> Supabase, donc chacune un jeu complet de données. Une suppression faite d'un
> seul côté laisse une copie intégrale sur l'autre — et l'attestation de l'étape
> 8 devient fausse.
>
> Les **sauvegardes** contiennent également les données. Leur sort s'écrit ici :
> `« … »`.

---

## 6. Contrôle

| Point | Fait ? |
|---|:--:|
| L'export a été **essayé au moins une fois**, sur des données réelles | `« ☐ »` |
| Le fichier produit a été relu par quelqu'un qui n'a pas écrit l'application | `« ☐ »` |
| Les rattachements entre objets survivent à l'export | `« ☐ »` |
| Les documents joints sont dans l'export, pas seulement leurs références | `« ☐ »` |
| La documentation du modèle est à jour | `« ☐ »` |
| Le délai annoncé a été mesuré, pas estimé | `« ☐ »` |

> La première ligne est la seule qui compte vraiment. Une procédure de
> réversibilité jamais exécutée est une intention : elle échoue toujours la
> première fois, et cette première fois ne devrait pas être le jour où un client
> part.
