# Contrôle de sécurité avant mise en service — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Cette liste se coche AVANT chaque mise en production, et se date. Elle n'est
  pas un audit : c'est le contrôle de ce qui, dans ce socle, se casse le plus
  souvent — et de ce qui ne se voit pas quand ça se casse.

  Une case non cochée n'interdit pas de livrer : elle oblige à écrire la raison
  et qui l'a acceptée. C'est la différence entre un risque pris et un oubli.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Version contrôlée** | `« v1.0.0 »` |
| **Environnement** | `« STAGING / PROD »` |
| **Contrôlé le** | `« JJ/MM/AAAA »` par `« Nom »` |
| **Référent sécurité** | `« Nom »` |

---

## 1. Authentification et autorisation

| # | Point | OK | Comment on l'a vérifié |
|---|---|:--:|---|
| 1 | L'authentification passe par le SSO du groupe | `« ☐ »` | |
| 2 | Aucun compte local, aucun mot de passe applicatif | `« ☐ »` | |
| 3 | **Chaque route porte sa garde de droits** — aucune exception | `« ☐ »` | `« revue route par route »` |
| 4 | Le refus est **testé**, pas seulement écrit | `« ☐ »` | `« tests d'intégration »` |
| 5 | Un appel direct à l'API, sans passer par l'écran, est refusé | `« ☐ »` | `« cas de test »` |
| 6 | Aucune règle de droit n'est recopiée hors de `packages/shared` | `« ☐ »` | |
| 7 | La session expire, et l'expiration est éprouvée | `« ☐ »` | |

> **Masquer un bouton n'est pas une protection.** Le point 5 est celui qui le
> vérifie, et c'est le seul : tous les autres passent au vert sur une application
> dont l'API est ouverte à qui sait forger une requête.

---

## 2. Données

| # | Point | OK | Comment |
|---|---|:--:|---|
| 8 | Schéma Postgres **dédié** à l'application | `« ☐ »` | |
| 9 | Rôle applicatif sans aucun droit hors de ce schéma | `« ☐ »` | `« essai de lecture d'un schéma voisin »` |
| 10 | Ce qui doit être vrai partout est en base : contrainte ou déclencheur | `« ☐ »` | |
| 11 | Aucune valeur calculée n'a de porte d'écriture | `« ☐ »` | |
| 12 | Les données sensibles identifiées au registre sont chiffrées comme prévu | `« ☐ »` | |
| 13 | Sauvegarde en place, fréquence et rétention conformes | `« ☐ »` | |
| 14 | **Une restauration réelle a été faite**, et sa durée constatée | `« ☐ »` | `« date, durée »` |

---

## 3. Secrets et configuration

| # | Point | OK | Comment |
|---|---|:--:|---|
| 15 | Aucun secret dans le dépôt — historique compris | `« ☐ »` | `« recherche sur l'historique »` |
| 16 | Les `.env.example` ne contiennent que des **noms** de variables | `« ☐ »` | |
| 17 | Les secrets de production sont posés sur la VM, hors du dépôt | `« ☐ »` | |
| 18 | Les jetons d'intégration ont le **périmètre minimal** et la lecture seule quand c'est possible | `« ☐ »` | |
| 19 | Un jeton à large portée est **borné côté application** | `« ☐ »` | `« … »` |
| 20 | La configuration est validée au démarrage, et l'application refuse de démarrer si elle est incomplète | `« ☐ »` | |
| 21 | Les secrets ont une date de rotation prévue | `« ☐ »` | `« … »` |

> Le point 19 vient d'un cas réel : un jeton GitHub à l'échelle de
> l'organisation, utilisé pour lire des fichiers Docker, doit voir sa route
> d'accès restreinte aux seuls chemins de conteneurisation. Sans cette borne
> côté application, la fonction devient un lecteur universel de dépôts privés —
> `.env`, clés et secrets de CI compris — pour quiconque y a accès.

---

## 4. Exposition réseau

| # | Point | OK | Comment |
|---|---|:--:|---|
| 22 | Les conteneurs n'écoutent que sur `127.0.0.1` | `« ☐ »` | `« ss -ltnp sur la VM »` |
| 23 | Le nginx de la VM est le seul écouteur public | `« ☐ »` | |
| 24 | TLS actif, certificat valide et renouvellement en place | `« ☐ »` | |
| 25 | Les ports sont alloués dans `ITS-53/Azure-Infra` **et vérifiés contre les upstreams nginx** | `« ☐ »` | |
| 26 | Aucune collision de port avec une application déjà en place | `« ☐ »` | |
| 27 | Les en-têtes de sécurité HTTP sont posés | `« ☐ »` | |

> Le registre des ports dit une **intention** ; la configuration nginx dit ce qui
> **tourne**. En cas de divergence, c'est nginx qui a le dernier mot — un service
> peut être proxifié en dur, sans upstream nommé, et rester invisible d'un
> contrôle qui ne regarde que le registre.

---

## 5. Application

| # | Point | OK | Comment |
|---|---|:--:|---|
| 28 | Toute entrée est validée côté serveur (zod), pas seulement côté écran | `« ☐ »` | |
| 29 | Le SQL est paramétré — aucune concaténation de valeur | `« ☐ »` | |
| 30 | Les messages d'erreur n'exposent ni trace, ni requête, ni chemin interne | `« ☐ »` | |
| 31 | Les fichiers déposés sont contrôlés : type, taille, nom | `« ☐ »` | `« ou : sans objet »` |
| 32 | Aucune donnée personnelle dans une URL ou un paramètre de requête | `« ☐ »` | |
| 33 | Les actions irréversibles demandent une confirmation **nommant l'objet** | `« ☐ »` | |
| 34 | Les journaux ne contiennent ni secret, ni donnée sensible | `« ☐ »` | |

---

## 6. Chaîne de construction

| # | Point | OK | Comment |
|---|---|:--:|---|
| 35 | Aucune vulnérabilité **critique** dans les dépendances | `« ☐ »` | `« npm audit »` |
| 36 | Les images sont construites une fois et **promues**, jamais reconstruites pour la production | `« ☐ »` | |
| 37 | L'image déployée est identifiée par son empreinte, pas seulement par son canal | `« ☐ »` | |
| 38 | Le déploiement en production est **soumis à approbation** | `« ☐ »` | `« règle sur l'environment GitHub »` |
| 39 | La CI ne publie aucun secret dans ses journaux | `« ☐ »` | |

---

## 7. Ce qui n'a pas été vérifié

| Point non coché | Pourquoi | Accepté par | Échéance |
|---|---|---|---|
| `« … »` | `« … »` | `« Nom »` | `« JJ/MM »` |

---

## 8. Verdict

**Résultat :** `« Mise en service autorisée / autorisée sous réserve / refusée »`

**Réserves :** `« … »`

| | Nom | Date |
|---|---|---|
| Contrôlé par | `« … »` | `« … »` |
| Validé par le référent sécurité | `« … »` | `« … »` |

> Ce document est **daté volontairement**. Il ne se met pas à jour : au contrôle
> suivant, on en écrit un nouveau. C'est une preuve à un instant donné, pas un
> mode d'emploi.
