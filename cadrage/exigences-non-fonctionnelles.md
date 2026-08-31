# Exigences non fonctionnelles — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  La règle unique de ce document : PAS D'ADJECTIF SANS CHIFFRE.

  « rapide », « sécurisé », « disponible », « robuste » ne se testent pas et ne
  se recettent pas. Ils se transforment, en fin de projet, en désaccord entre
  quelqu'un qui trouve que ça va et quelqu'un qui trouve que non — sans arbitre.

  Chaque ligne porte donc une VALEUR et une MÉTHODE DE MESURE. Une valeur qu'on
  ne sait pas fixer s'écrit « À COMPLÉTER », jamais un adjectif.

  Supprimer ce commentaire une fois le document rempli.
-->

Référence : [`cahier-des-charges.md` §4](cahier-des-charges.md#4-exigences-non-fonctionnelles).
Les valeurs par défaut du groupe sont celles de [`docs/STACK.md`](../docs/STACK.md) ;
ce document ne les répète que lorsqu'il les **durcit** ou les **assouplit**.

---

## 1. Performance

| # | Exigence | Valeur | Mesurée comment | Priorité |
|---|---|---|---|:--:|
| ENF-01 | Affichage d'un écran de liste courant | `« < 1,5 s au 95e centile »` | `« chronométrage sur STAGING, jeu de N enregistrements »` | Must |
| ENF-02 | Recherche sur `« objet »` | `« < 3 s »` | `« … »` | Must |
| ENF-03 | Enregistrement d'un formulaire | `« < 1 s »` | `« … »` | Should |
| ENF-04 | Export `« objet »` en CSV | `« < 10 s pour N lignes »` | `« … »` | Should |

> Un temps de réponse s'exprime **au centile**, pas en moyenne. Une moyenne à
> 800 ms peut cacher un utilisateur sur vingt qui attend huit secondes — et c'est
> lui qui appelle.

**Volumétrie de référence pour ces mesures :** `« N enregistrements de X, N
utilisateurs, N ans d'historique »`. Sans elle, les chiffres ci-dessus ne
veulent rien dire.

---

## 2. Disponibilité et exploitation

| # | Exigence | Valeur | Priorité |
|---|---|---|:--:|
| ENF-10 | Plage de service | `« 7 h – 20 h, jours ouvrés »` | Must |
| ENF-11 | Disponibilité sur la plage | `« 99 % »` | Must |
| ENF-12 | Fenêtre de maintenance | `« … »` | Should |
| ENF-13 | Sauvegarde de la base | `« quotidienne, rétention N jours »` | Must |
| ENF-14 | Objectif de point de reprise (RPO) | `« 24 h »` | Must |
| ENF-15 | Objectif de temps de reprise (RTO) | `« 4 h »` | Must |
| ENF-16 | Restauration éprouvée | `« un test de restauration réel avant la mise en service »` | Must |

> Une sauvegarde jamais restaurée n'est pas une sauvegarde : c'est un fichier
> dont on suppose qu'il fonctionne. La ligne ENF-16 est la seule qui transforme
> la supposition en fait — elle se coche dans le
> [cahier de recette](../qualite/cahier-de-recette.md), pas dans une intention.

---

## 3. Sécurité

| # | Exigence | Valeur | Priorité |
|---|---|---|:--:|
| ENF-20 | Authentification | SSO du groupe (Entra ID via Authelia) | Must |
| ENF-21 | Autorisation | Vérifiée **côté API** sur chaque route, sans exception | Must |
| ENF-22 | Chiffrement en transit | TLS, terminé par le nginx de la VM | Must |
| ENF-23 | Chiffrement au repos | `« chiffrement du disque de la VM / colonne chiffrée pour X »` | Must |
| ENF-24 | Cloisonnement | Schéma Postgres dédié + rôle applicatif dédié | Must |
| ENF-25 | Exposition réseau | Conteneurs sur `127.0.0.1` ; nginx seul écouteur public | Must |
| ENF-26 | Journalisation des accès | `« qui, quoi, quand — sur les objets sensibles »` | `« … »` |
| ENF-27 | Piste d'audit | `« consultable par qui, conservée N mois »` | `« … »` |
| ENF-28 | Secrets | Hors du dépôt, posés en variables d'environnement sur la VM | Must |
| ENF-29 | Dépendances | Aucune vulnérabilité critique connue à la mise en service | Must |

Détail et vérification : [`conformite/checklist-securite.md`](../conformite/checklist-securite.md).

---

## 4. Données personnelles

| # | Exigence | Valeur | Priorité |
|---|---|---|:--:|
| ENF-30 | Minimisation | `« les données collectées et leur justification — une par une »` | Must |
| ENF-31 | Durée de conservation | `« N ans, puis … »` | Must |
| ENF-32 | Purge automatique | `« oui, à N / non, purge manuelle documentée »` | `« … »` |
| ENF-33 | Droit d'accès et de rectification | `« comment il s'exerce, et par qui »` | Must |
| ENF-34 | Export des données d'une personne | `« format, délai »` | `« … »` |
| ENF-35 | Localisation des données | `« région Azure … — aucun transfert hors UE »` | Must |

Le détail vit dans le
[registre des traitements](../conformite/registre-des-traitements.md). Ces
exigences en sont la traduction **testable** : c'est ici qu'elles deviennent des
cas de tests.

---

## 5. Accessibilité et ergonomie

| # | Exigence | Valeur | Priorité |
|---|---|---|:--:|
| ENF-40 | Niveau d'accessibilité | `« WCAG 2.1 AA sur les écrans du parcours principal »` | `« … »` |
| ENF-41 | Contraste minimal | `« 4,5:1 sur le texte courant, dans les DEUX thèmes »` | Must |
| ENF-42 | Navigation clavier | `« tout le parcours principal, sans piège au focus »` | `« … »` |
| ENF-43 | Thème clair et sombre | Toute couleur nouvelle existe dans les deux | Must |
| ENF-44 | Taille de texte et contraste élevé | Préférences de compte, persistées | Must |
| ENF-45 | Vérification automatisée | `axe-core` sur les écrans principaux, en intégration continue | Must |

> La vérification automatisée (ENF-45) attrape environ un tiers des défauts
> d'accessibilité. Elle ne remplace pas une passe manuelle au clavier : elle
> évite que les deux tiers restants soient noyés sous des erreurs triviales.

---

## 6. Compatibilité

| # | Exigence | Valeur |
|---|---|---|
| ENF-50 | Navigateurs | `« Edge et Chrome, deux dernières versions »` |
| ENF-51 | Résolution minimale | `« 1366 × 768 »` |
| ENF-52 | Mobile / tablette | `« consultation seule / complet / non »` |
| ENF-53 | Impression / export PDF | `« quels écrans, ou aucun »` |

---

## 7. Maintenabilité et exploitation courante

| # | Exigence | Valeur |
|---|---|---|
| ENF-60 | Couverture de tests de l'API | `« ≥ 70 % des lignes, seuil bloquant en CI »` |
| ENF-61 | Tests de bout en bout | `« le parcours principal, joué à chaque PR »` |
| ENF-62 | Sonde de santé | `/api/health` — état de l'API **et** de la base |
| ENF-63 | Journaux | `« format, niveau, durée de rétention sur la VM »` |
| ENF-64 | Délai de reconstruction complète | `« depuis un dépôt vierge, en moins de N minutes »` |
| ENF-65 | Documentation de déploiement | Écrite **avant** la première mise en service |

---

## 8. Réversibilité

| # | Exigence | Valeur |
|---|---|---|
| ENF-70 | Format d'export intégral | `« dump SQL + CSV par table métier »` |
| ENF-71 | Délai de mise à disposition | `« N jours ouvrés après demande »` |
| ENF-72 | Documentation du modèle de données | `« … »` |
| ENF-73 | Sort des données à l'arrêt du service | `« … »` |

Détail : [`conformite/reversibilite.md`](../conformite/reversibilite.md).

---

## 9. Ce qui n'est pas exigé

<!-- COMMENT REMPLIR
  Aussi utile que le reste. Écrire ici ce qu'on a délibérément renoncé à exiger
  évite qu'on le reproche au projet plus tard, et évite surtout qu'un développeur
  le construise « au cas où ».
-->

| Sujet | Pourquoi ce n'est pas exigé |
|---|---|
| `« Haute disponibilité multi-VM »` | `« Volumétrie et criticité ne le justifient pas ; RTO de 4 h accepté. »` |
| `« Support mobile complet »` | `« Usage exclusivement sur poste, constaté auprès des N utilisateurs. »` |
| `« … »` | `« … »` |

---

## 10. Contrôle avant démarrage

| Point | Fait ? |
|---|:--:|
| Aucune ligne ne contient d'adjectif sans valeur chiffrée | `« ☐ »` |
| Chaque exigence Must porte une méthode de mesure | `« ☐ »` |
| La volumétrie de référence des mesures de performance est écrite | `« ☐ »` |
| Les exigences de sécurité sont reprises dans la checklist sécurité | `« ☐ »` |
| Les exigences de données personnelles correspondent au registre | `« ☐ »` |
| Chaque exigence Must a au moins un cas de test | `« ☐ »` |
