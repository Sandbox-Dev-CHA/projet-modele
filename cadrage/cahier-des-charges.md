# Cahier des charges — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Ce document est le point de départ de tout. Tout ce qui n'y est pas écrit sera
  soit inventé par quelqu'un, soit découvert en recette. Les deux coûtent cher.

  Il est lu par un humain ET par l'agent d'analyse (`/analyser-cdc`) : ses neuf
  sections sont celles que cet agent parcourt. Ne pas en changer la numérotation
  sans mettre à jour l'agent.

  Un champ qu'on ne sait pas remplir s'écrit « À COMPLÉTER — question posée à X
  le JJ/MM ». Jamais une valeur plausible : elle deviendrait une exigence.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Code projet** | `« ABC »` |
| **Version du document** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Statut** | `« brouillon / en relecture / validé »` |
| **Rédacteur** | `« Nom »` |
| **Sponsor / commanditaire** | `« Nom, fonction »` |
| **Parcours retenu** | `« allégé / complet »` — voir [le parcours projet](README.md#1-quel-parcours-pour-ce-projet) |
| **Nature** | `« interne / prestation client facturée »` |
| **Version du modèle** | `« 1.1.0 »` |

> **Si « prestation client facturée » :** l'[annexe A](#annexe-a--volet-contractuel)
> est obligatoire. Elle porte ce qui engage — périmètre, recette, propriété,
> garantie, réversibilité.

---

## 1. Contexte et enjeux

### 1.1 La situation aujourd'hui

<!-- COMMENT REMPLIR
  Décrire ce qui se passe RÉELLEMENT aujourd'hui, pas ce qui devrait se passer.
  Nommer l'outil actuel (Excel, papier, logiciel tiers, rien). Le vrai sujet
  d'un projet de remplacement est presque toujours dans ce qui a poussé les gens
  à contourner l'outil existant.
-->

`« Comment le besoin est traité aujourd'hui, et par qui. »`

**Ce que ça remplace :** `« Nom du fichier, de l'outil ou du processus. »`

**Pourquoi ça ne suffit plus :** `« Le fait déclencheur — pas une généralité. »`

*Exemple — le suivi des remontées vit dans un classeur `Suivi de projet.xlsm`
posé sur un partage réseau : une seule personne peut l'ouvrir en écriture, les
identifiants sont recalculés à chaque tri, et les captures d'écran sont des
chemins réseau qui cassent dès qu'on déplace un dossier.*

### 1.2 Les objectifs et leurs indicateurs

<!-- COMMENT REMPLIR
  Un objectif sans indicateur chiffré n'est pas un objectif, c'est une intention.
  Une cible sans date ne se mesure jamais. Trois à cinq objectifs suffisent.
-->

| # | Objectif | Indicateur | Valeur actuelle | Cible | À quelle date |
|---|---|---|---|---|---|
| O1 | `« … »` | `« … »` | `« … »` | `« … »` | `« … »` |
| O2 | | | | | |
| O3 | | | | | |

### 1.3 Le parcours retenu et pourquoi

`« Allégé ou complet, et la raison en une phrase. »`

---

## 2. Utilisateurs et besoins métier

### 2.1 Les profils d'utilisateurs

| Profil | Combien | Ce qu'il vient faire | Fréquence d'usage | Ce qui le bloque aujourd'hui |
|---|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« quotidien / hebdo / mensuel »` | `« … »` |

> **Un profil n'est pas un rôle applicatif.** Le profil décrit un métier ; le
> rôle décrit un niveau de droits. Les rôles se posent en §4.3, une fois qu'on
> sait ce que chaque profil doit pouvoir faire.

### 2.2 Le processus cible

<!-- COMMENT REMPLIR
  Décrire le processus de bout en bout, du déclencheur au résultat, en nommant
  QUI fait chaque étape. Un diagramme Mermaid vaut mieux qu'un paragraphe.
  Les schémas se dessinent, ils ne se collent pas (charte documentaire, §3).
-->

```mermaid
flowchart LR
  A["« Déclencheur »"] --> B["« Étape 1 — qui ? »"]
  B --> C["« Étape 2 — qui ? »"]
  C --> D["« Résultat »"]
```

`« Le processus en toutes lettres, avec les cas particuliers. »`

### 2.3 Volumétrie et saisonnalité

| Objet métier | Volume initial (reprise) | Créations par an | Pic | Rétention attendue |
|---|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« quand, et combien »` | `« … »` |

> La volumétrie décide de l'architecture bien plus que la liste des écrans. Un
> chiffre absent ici devient une hypothèse en §6, et une mauvaise surprise en
> production.

### 2.4 Les cas particuliers qui font mal

`« Les exceptions que tout le monde connaît et que personne n'écrit : le dossier
repris d'une autre équipe, le client à cheval sur deux entités, la clôture de
fin d'exercice. C'est là que naissent les tickets. »`

---

## 3. Exigences fonctionnelles

<!-- COMMENT REMPLIR
  Cette section pose les grandes fonctions attendues. Le DÉTAIL exigence par
  exigence, avec ses règles de gestion, va dans exigences-fonctionnelles.md —
  qui est le document de référence pour le backlog.

  Ici : les fonctions majeures, leur priorité, et rien de plus.
-->

| # | Fonction attendue | Profils concernés | Priorité |
|---|---|---|:--:|
| F1 | `« … »` | `« … »` | `« Must »` |
| F2 | | | `« Should »` |
| F3 | | | `« Could »` |

**Priorisation MoSCoW** — *Must* : sans elle, le projet ne sert à rien.
*Should* : importante, mais contournable une version. *Could* : confort.
*Won't* : explicitement hors de cette version, et écrit pour qu'on cesse d'en
reparler.

Détail complet : [`exigences-fonctionnelles.md`](exigences-fonctionnelles.md).

### 3.1 Ce qui est HORS périmètre

<!-- COMMENT REMPLIR
  La section la plus rentable du document. Chaque ligne écrite ici est une
  discussion qu'on n'aura pas trois fois. Écrire aussi POURQUOI c'est dehors :
  « pas dans cette version » et « jamais » n'appellent pas la même réponse.
-->

| Ce qui est exclu | Pourquoi | Reconsidéré quand ? |
|---|---|---|
| `« … »` | `« … »` | `« jamais / v2 / si X »` |

---

## 4. Exigences non fonctionnelles

Le détail chiffré est dans
[`exigences-non-fonctionnelles.md`](exigences-non-fonctionnelles.md). Cette
section n'en porte que les décisions structurantes.

### 4.1 Performance et disponibilité

| | Attendu | Comment on le mesure |
|---|---|---|
| Temps d'affichage d'un écran courant | `« < 1,5 s »` | `« … »` |
| Temps d'une recherche sur `« objet »` | `« < 3 s »` | `« … »` |
| Disponibilité | `« heures ouvrées / 24-7 »` | `« … »` |
| Utilisateurs simultanés | `« … »` | `« … »` |

### 4.2 Sécurité et données personnelles

| Question | Réponse |
|---|---|
| Des données personnelles sont-elles traitées ? | `« oui / non »` |
| Des données sensibles (santé, RH, financières, condamnations) ? | `« oui / non — lesquelles »` |
| Base légale envisagée | `« intérêt légitime / contrat / obligation légale / consentement »` |
| Durée de conservation cible | `« … »` |
| Une AIPD est-elle nécessaire ? | `« oui / non / à évaluer »` → [grille AIPD](../conformite/grille-aipd.md) |
| DPO du groupe | `« Nom, contact »` |
| Référent sécurité | `« Nom, contact »` |

> **Si des données personnelles sont traitées, le
> [registre des traitements](../conformite/registre-des-traitements.md) est
> obligatoire** — parcours allégé compris. Ce n'est pas une formalité de fin de
> projet : il décide du modèle de données.

### 4.3 Droits et habilitations

| Rôle applicatif | Qui l'attribue | Ce qu'il ouvre | Ce qui lui reste fermé |
|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« … »` |

**Authentification :** SSO du groupe (Entra ID via Authelia) — voir
[la stack](../docs/STACK.md). Tout autre mode est une dérogation à écrire.

> Les droits se vérifient **côté API**. Masquer un bouton n'est pas une
> protection ; c'est le refus côté serveur qui l'est.

### 4.4 Accessibilité et ergonomie

| | |
|---|---|
| Niveau visé | `« RGAA / WCAG 2.1 AA »` |
| Thème clair et sombre | Attendu — toute couleur nouvelle existe dans les deux |
| Taille de texte et contraste élevé | Préférences de compte |
| Navigation clavier complète | `« oui / partielle — laquelle »` |
| Postes et navigateurs cibles | `« … »` |
| Mobile / tablette | `« consultation seule / complet / non »` |

---

## 5. Charte graphique et expérience utilisateur

| | |
|---|---|
| Design system | `altoneo-charting` (composants `Alt*`) — imposé |
| Identité | Altonéo / IT Solutions |
| Écarts demandés | `« aucun / lesquels, et pourquoi »` |
| Maquettes existantes | `« lien / aucune »` |

> Le design system ne se contourne pas composant par composant. Un besoin qu'il
> ne couvre pas se remonte **au design system**, pas dans le projet : sinon
> chaque application redéveloppe son propre bouton et deux écrans du groupe ne se
> ressemblent plus.

---

## 6. Architecture, intégrations et réversibilité

### 6.1 Stack

Imposée, et **non négociable sans dérogation écrite** :
voir [`docs/STACK.md`](../docs/STACK.md).

`« Écart demandé, s'il y en a un, et sa raison. À défaut : "aucun écart". »`

### 6.2 Hébergement

| | |
|---|---|
| Environnements | STAGING et PROD, deux VM Azure **indépendantes** |
| Base | Supabase auto-hébergée sur chaque VM, schéma dédié |
| Localisation des données | `« région Azure »` — à confirmer pour le registre RGPD |
| Exposition | nginx de la VM, seul écouteur public |
| Ports | à allouer dans `ITS-53/Azure-Infra` — **jamais posés sans vérifier la collision** |

### 6.3 Intégrations avec le SI

| Système | Flux | Données échangées | Sens | Mode | Fréquence | Qui tient la donnée |
|---|---|---|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« lecture / écriture »` | `« API / fichier / base »` | `« temps réel / nuit »` | `« eux / nous »` |

> **Ce qu'on ne tient pas, on ne le recopie pas.** Une donnée tenue par un autre
> système est lue chez lui à l'affichage. Une copie diverge au premier changement,
> et celui qui la consulte ne peut pas savoir laquelle ment.

> **Rien ne dépend du réseau en test.** Une intégration non configurée rend un
> état explicite (« intégration non configurée ») et n'échoue pas. C'est le mode
> nominal en local et en intégration continue.

### 6.4 Reprise de l'existant

| Source | Volume | Qualité attendue | Qui la nettoie | Reprise unique ou double-run ? |
|---|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« … »` | `« … »` |

### 6.5 Réversibilité et propriété des données

Voir [`conformite/reversibilite.md`](../conformite/reversibilite.md).

| | |
|---|---|
| Propriétaire des données | `« … »` |
| Format d'export garanti | `« CSV / JSON / dump SQL »` |
| Délai d'export sur demande | `« … »` |
| Sort des données en fin de contrat | `« … »` |

---

## 7. Conformité métier et réglementaire

| Sujet | Applicable ? | Ce que ça impose |
|---|:--:|---|
| Archivage à valeur probante | `« oui/non »` | `« … »` |
| Piste d'audit fiable | `« oui/non »` | `« … »` |
| Normes de la profession comptable | `« oui/non »` | `« … »` |
| Facturation électronique | `« oui/non »` | `« … »` |
| Secret professionnel | `« oui/non »` | `« … »` |
| Autre | `« … »` | `« … »` |

`« Sans objet » est acceptable ici — s'il est justifié en une ligne. Sans
justification, il est indiscernable d'un oubli.`

---

## 8. Organisation, budget et pilotage

### 8.1 Les acteurs

| Rôle projet | Nom | Ce qu'il décide | Disponibilité |
|---|---|---|---|
| Sponsor | `« … »` | `« … »` | `« … »` |
| Chef de projet | `« … »` | `« … »` | `« … »` |
| Référent métier | `« … »` | `« … »` | `« … »` |
| Testeur(s) | `« … »` | `« … »` | `« … »` |
| Développeur(s) | `« … »` | `« … »` | `« … »` |

### 8.2 Jalons

| Jalon | Date visée | Ce qui doit être vrai pour le franchir |
|---|---|---|
| `« … »` | `« … »` | `« … »` |

### 8.3 Budget

Le chiffrage détaillé est produit par `/chiffrer` dans `chiffrage/`. Ici : le
cadre.

| | |
|---|---|
| Enveloppe | `« … »` |
| Coûts **récurrents** (hébergement, licences, maintenance) | `« … »` |
| Qui valide un dépassement | `« … »` |

> Le TCO oublie presque toujours le récurrent. Une application qui coûte
> 30 j-h à construire et 400 €/an à héberger n'a pas le même dossier qu'une qui
> coûte 30 j-h et 12 000 €/an de licences.

### 8.4 Suivi

| | |
|---|---|
| Plan d'actions | Dans **Project-Management** — voir [le mode d'emploi](../pilotage/plan-actions.md) |
| Backlog technique | GitHub Projects du dépôt |
| Comité de pilotage | `« fréquence, participants »` — [trame](../pilotage/comite-de-pilotage.md) |
| Réunion d'équipe | `« fréquence »` |

### 8.5 Recette

| | |
|---|---|
| Qui recette | `« … »` |
| Où | `« environnement STAGING »` |
| Sur quelle base | [Cahier de recette](../qualite/cahier-de-recette.md) |
| Critère de prononcé | `« … »` — voir la règle de sortie du cahier de recette |
| Durée de garantie après mise en service | `« … »` |

---

## 9. Grille de complétude

<!-- COMMENT REMPLIR
  À remplir en dernier, en relisant. C'est le contrôle que l'agent d'analyse
  reprendra point par point. Un ⚠️ ou un ❌ assumé et justifié vaut mieux qu'un
  ✅ de complaisance : c'est ce tableau qui dit si le projet peut démarrer.
-->

| # | Point de contrôle | Statut | Justification en une ligne |
|---|---|:--:|---|
| 1 | Le problème à résoudre est décrit, pas seulement la solution | `« ✅ / ⚠️ / ❌ »` | |
| 2 | Chaque objectif a un indicateur **chiffré** et une date | | |
| 3 | Les profils d'utilisateurs sont nommés et dénombrés | | |
| 4 | La volumétrie est chiffrée pour chaque objet métier | | |
| 5 | Le hors-périmètre est écrit, avec sa raison | | |
| 6 | Les exigences fonctionnelles sont priorisées en MoSCoW | | |
| 7 | Les exigences non fonctionnelles portent des **valeurs**, pas des adjectifs | | |
| 8 | Le traitement de données personnelles est tranché (oui/non) | | |
| 9 | Les rôles et ce qu'ils ouvrent sont posés | | |
| 10 | Les intégrations disent qui tient la donnée | | |
| 11 | La reprise de l'existant est cadrée (volume, qualité, qui nettoie) | | |
| 12 | La réversibilité est décrite (format, délai, propriété) | | |
| 13 | Les jalons ont un critère de franchissement, pas seulement une date | | |
| 14 | Le budget inclut le **récurrent** | | |

**Verdict :** `« Le projet peut démarrer / doit être complété sur les points N,
N et N avant démarrage. »`

---

## Annexe A — Volet contractuel

<!-- COMMENT REMPLIR
  Obligatoire pour une PRESTATION CLIENT FACTURÉE. À supprimer entièrement pour
  un projet interne : une annexe vide laisse croire qu'on a oublié de la remplir.

  Cette annexe n'est pas un contrat et ne s'y substitue pas. Elle rassemble ce
  que le contrat devra reprendre, et ce sur quoi l'équipe s'engage.
-->

### A.1 Périmètre engageant

`« La liste des exigences Must, nommées par leur numéro, qui constituent
l'engagement. Tout ce qui n'y figure pas est hors engagement. »`

### A.2 Conditions de recette

| | |
|---|---|
| Environnement de recette | `« … »` |
| Durée de la campagne | `« … »` |
| Qui prononce | `« … »` |
| Critère de prononcé | `« … cas de tests Must en OK, aucun défaut bloquant ouvert »` |
| Traitement des défauts | `« bloquant : correction avant prononcé ; mineur : liste de réserves »` |
| Recette tacite | `« prononcée d'office après N jours ouvrés sans retour »` |

Le procès-verbal se trouve en annexe du
[cahier de recette](../qualite/cahier-de-recette.md).

### A.3 Propriété intellectuelle

`« À qui appartient le code produit. Ce qui reste propriété du groupe
(socle, design system, outillage). Les composants tiers et leurs licences. »`

### A.4 Garantie et maintenance

| | |
|---|---|
| Durée de garantie | `« … mois après prononcé de la recette »` |
| Ce que couvre la garantie | `« correction des défauts, pas les évolutions »` |
| Délai d'intervention par gravité | `« bloquant : … / majeur : … / mineur : … »` |
| Maintenance au-delà | `« contrat séparé / incluse / non prévue »` |

### A.5 Réversibilité

Reprend [`conformite/reversibilite.md`](../conformite/reversibilite.md) et y
ajoute les délais contractuels.

### A.6 Sous-traitance et hébergement

| | |
|---|---|
| Hébergeur | `« Microsoft Azure, région … »` |
| Sous-traitants au sens RGPD | `« liste »` |
| Contrat de sous-traitance (art. 28) | `« signé le … / à établir »` |
| Transfert hors UE | `« aucun / lequel, et sur quelle garantie »` |

---

## Ce qui reste à trancher

<!-- COMMENT REMPLIR
  La dernière section, et la plus utile en atelier. Une question ouverte écrite
  ici vaut mieux qu'une réponse inventée ailleurs dans le document.
  Vider cette section au fil des réponses ; ne pas la supprimer tant qu'elle a
  du contenu.
-->

| # | Question | Qui répond | Depuis quand | Bloquant ? |
|---|---|---|---|:--:|
| Q1 | `« … »` | `« … »` | `« JJ/MM »` | `« oui/non »` |
