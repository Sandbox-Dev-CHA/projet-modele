# Qualité et recette

Ce dossier porte la **preuve** : ce qui a été vérifié, par qui, et sur quoi on
s'appuie pour dire qu'une livraison est bonne.

| Fichier | Ce que c'est | Quand l'écrire |
|---|---|---|
| [`strategie-de-test.md`](strategie-de-test.md) | Ce qu'on teste, à quel niveau, et ce qu'on ne teste pas | Au cadrage |
| [`definition-of-done.md`](definition-of-done.md) | Les portes d'entrée et de sortie d'une story | Au cadrage, puis figées |
| [`cas-de-tests.md`](cas-de-tests.md) | Le catalogue des scénarios rejoués à chaque campagne | Au fil des stories |
| [`cahier-de-recette.md`](cahier-de-recette.md) | Le déroulé d'une campagne, et son procès-verbal | Avant la recette |

---

## Les quatre niveaux, et ce qu'ils attrapent

| Niveau | Où | Ce qu'il attrape | Ce qu'il n'attrape pas |
|---|---|---|---|
| **Intégration API** | `apps/api/test/`, vitest sur une **vraie base** | Les règles métier, les droits, le SQL | Ce qui ne se voit qu'à l'écran |
| **Bout en bout** | `apps/web/e2e/`, Playwright | Le parcours réel, le câblage complet | Les cas limites — trop lent pour les couvrir tous |
| **Accessibilité** | `apps/web/e2e/`, axe-core | Contrastes, libellés, structure | Environ deux tiers des défauts réels d'accessibilité |
| **Recette** | Un humain, sur STAGING | Ce que le métier attendait vraiment | Les régressions — c'est le travail des trois premiers |

**Le SQL n'est jamais simulé.** Un test qui remplace la base par un double
vérifie que le code appelle ce qu'on croit qu'il appelle, pas que la base répond
ce qu'on croit qu'elle répond. Les contraintes, les déclencheurs et les
conversions de type sont précisément ce qui casse — et précisément ce qu'un
double masque.

**Tester le refus autant que la réussite.** Un droit non éprouvé finit par
sauter : il suffit d'une garde oubliée sur une route pour qu'une fonction
réservée s'ouvre à tous, sans qu'aucun test au vert ne s'en aperçoive.

**Rien ne dépend du réseau.** Une intégration non configurée rend un état
explicite (« intégration non configurée ») et n'échoue pas. C'est le mode nominal
en local et en intégration continue.

---

## Un cas de test et une remontée ne sont pas la même chose

| | Cas de test | Remontée |
|---|---|---|
| Ce que c'est | Un scénario qu'on **rejoue** à chaque campagne | Un défaut qu'on **corrige une fois** |
| Où il vit | [`cas-de-tests.md`](cas-de-tests.md), puis l'espace Tests de Project-Management | L'onglet Remontées de Project-Management |
| Sa durée de vie | Celle de la fonctionnalité | Celle de la correction |

Le pont entre les deux : un cas de test en **KO** se promeut en remontée en un
clic, sans rien ressaisir. C'est le seul lien, et il va dans un seul sens.

---

## Les commandes utiles

```bash
npm test                    # intégration API sur une vraie base
npm run test:couverture     # + rapport de couverture et seuils
npm run test:e2e            # Playwright, parcours et accessibilité
npm run test:e2e:ui         # Playwright en mode interactif, pour mettre au point
```
