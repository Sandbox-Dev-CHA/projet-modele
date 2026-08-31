# Plans d'implémentation

Un plan par story, écrit **avant** de coder, produit par `/planifier-story`
(agent `cdc-story-plan`) ou à la main depuis
[`MODELE-plan.md`](MODELE-plan.md).

Nommage : `plans/US-003-plan.md`.

---

## Pourquoi planifier une story avant de la coder

Parce que les trois questions coûteuses se posent **avant** le premier fichier,
et qu'aucune ne se voit dans une story :

1. **Qu'est-ce qui change en base ?** Une colonne ajoutée en cours de route
   entraîne une migration non prévue, un miroir à recopier et un déploiement à
   refaire.
2. **Quel est le contrat d'API ?** Le front et l'API s'écrivent souvent en
   parallèle. Un contrat écrit avant est un contrat ; un contrat écrit après est
   une constatation.
3. **Où vit la règle de droit ?** Dans `packages/shared`, appelée des deux côtés.
   Cette réponse doit être donnée avant, pas découverte au moment où l'écran la
   réimplémente.

Un plan tient sur deux écrans. S'il en fait cinq, la story est trop grosse — et
c'est le plan qui vient de le démontrer.

---

## Quand on peut s'en passer

- Une story à 1 ou 2 points sans impact en base ni nouvelle route.
- Une correction de défaut : le
  [cas de test en échec](../qualite/cas-de-tests.md) tient lieu de plan.

Dans les deux cas, l'exemption s'écrit dans la story. Un plan « oublié » et un
plan « jugé inutile » ne se distinguent pas six mois plus tard.

---

## Le contrôle avant de coder

| Point | Fait ? |
|---|:--:|
| Chaque critère d'acceptation de la story a son test dans le plan | `« ☐ »` |
| L'impact en base est décrit, migration comprise | `« ☐ »` |
| Le contrat d'API est écrit (chemin, corps, codes de retour, refus) | `« ☐ »` |
| Les droits sont posés, et le refus est testé | `« ☐ »` |
| Les tâches sont séquencées, et chacune tient dans une journée | `« ☐ »` |
