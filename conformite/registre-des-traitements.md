# Fiche de traitement — « Nom du projet »

<!--
  TRAME — À REMPLIR PUIS À NETTOYER.

  Cette fiche a la forme attendue d'une entrée au registre des activités de
  traitement (RGPD, art. 30). Elle alimente le registre tenu par le groupe : elle
  ne le remplace pas.

  Elle se remplit AU CADRAGE, parce qu'elle décide du modèle de données — une
  durée de conservation, c'est une date d'échéance en base et une purge ; une
  base légale « consentement », c'est le consentement, sa date et son retrait à
  stocker.

  Un champ inconnu s'écrit « À COMPLÉTER — question posée à X le JJ/MM ». Jamais
  une réponse plausible : elle serait recopiée telle quelle dans le registre du
  groupe.

  Supprimer ce commentaire une fois le document rempli.
-->

| | |
|---|---|
| **Traitement** | `« Intitulé métier, pas le nom de l'application »` |
| **Application** | `« Nom »` |
| **Version de la fiche** | `« 0.1 »` — `« JJ/MM/AAAA »` |
| **Rédacteur** | `« Nom »` |
| **Relu par le DPO le** | `« JJ/MM/AAAA — ou : en attente »` |

---

## 1. Responsable et acteurs

| | |
|---|---|
| Responsable de traitement | `« Entité juridique »` |
| DPO | `« Nom, contact »` |
| Responsable opérationnel | `« Nom, fonction »` |
| Sous-traitants (art. 28) | `« Microsoft Azure (hébergement) ; … »` |
| Contrat de sous-traitance | `« signé le … / à établir »` |

---

## 2. Finalités

| # | Finalité | Base légale | Justification |
|---|---|---|---|
| 1 | `« … »` | `« intérêt légitime »` | `« … »` |
| 2 | | | |

**Bases légales possibles** — exécution d'un contrat · obligation légale ·
intérêt légitime · consentement · mission d'intérêt public · sauvegarde
d'intérêts vitaux.

> **Une finalité par ligne, et une base légale par finalité.** Un traitement qui
> sert à trois choses sous une seule base légale est un traitement dont on n'a pas
> encore décidé ce qu'il fait. C'est aussi ce qui rend impossible de répondre à
> « pourquoi conservez-vous cette donnée ? ».

**Si la base est le consentement :** il faut stocker le consentement, sa date,
sa preuve et son retrait. Cela se traduit par des colonnes. À écrire dans les
[exigences fonctionnelles](../cadrage/exigences-fonctionnelles.md).

---

## 3. Personnes concernées

| Catégorie | Combien | Relation avec le responsable |
|---|---|---|
| `« Collaborateurs du groupe »` | `« … »` | `« salariés »` |
| `« Clients »` | `« … »` | `« contractuelle »` |
| `« … »` | | |

**Des mineurs sont-ils concernés ?** `« oui / non »`
**Des personnes vulnérables ?** `« oui / non »`

---

## 4. Données traitées

| Catégorie | Données précises | Origine | Obligatoire ? | Sensible ? | Conservation |
|---|---|---|:--:|:--:|---|
| Identité | `« nom, prénom, courriel professionnel »` | `« annuaire Entra ID »` | oui | non | `« … »` |
| Connexion | `« identifiant SSO, horodatage »` | `« SSO »` | oui | non | `« … »` |
| `« Métier »` | `« … »` | `« saisie »` | | | |

**Données sensibles au sens de l'article 9** — santé, origine, opinions,
religion, syndicat, génétique, biométrie, vie sexuelle — et **article 10** —
infractions et condamnations :

`« Aucune / lesquelles, et sur quelle exception de l'article 9 elles reposent »`

> **Minimisation.** Chaque donnée collectée doit servir à une finalité nommée en
> §2. Une donnée « qui pourrait servir un jour » est une donnée qu'on ne saura
> pas justifier — et qu'il faudra pourtant protéger, conserver et purger.

---

## 5. Durées de conservation

| Donnée | Base active | Puis | Total | Comment la purge se fait |
|---|---|---|---|---|
| `« … »` | `« N ans après … »` | `« archivage N ans / suppression »` | `« … »` | `« automatique à l'échéance / manuelle, procédure … »` |

**Point de départ du décompte :** `« … »` — c'est ce qui manque le plus souvent.
« 5 ans » ne veut rien dire sans « à compter de quoi ».

**Si la purge est manuelle**, elle est une action récurrente dans
[Project-Management](../pilotage/plan-actions.md), avec un responsable. Sinon
elle n'aura pas lieu.

---

## 6. Destinataires

| Destinataire | Ce qu'il reçoit | Pourquoi | Interne / externe |
|---|---|---|---|
| `« … »` | `« … »` | `« … »` | `« … »` |

**Transferts hors Union européenne :** `« aucun / lequel, et sur quelle garantie
(clauses contractuelles types, décision d'adéquation) »`

---

## 7. Hébergement et sécurité

| | |
|---|---|
| Hébergeur | `« Microsoft Azure — région … »` |
| Localisation des données | `« … »` |
| Base | Supabase auto-hébergée sur la VM, schéma `« nom_du_schema »` |
| Cloisonnement | Schéma dédié + rôle applicatif dédié, sans droit hors du schéma |
| Chiffrement en transit | TLS, terminé par nginx |
| Chiffrement au repos | `« chiffrement du disque de la VM / colonne chiffrée pour … »` |
| Contrôle d'accès | SSO du groupe, autorisations vérifiées côté API |
| Journalisation | `« qui, quoi, quand — sur quels objets, conservée N mois »` |
| Sauvegardes | `« fréquence, rétention, où »` |

Détail et contrôle : [`checklist-securite.md`](checklist-securite.md).

> **Deux VM indépendantes, deux jeux de données personnelles.** Une purge, un
> export ou une suppression demandée par une personne se fait **des deux côtés**.
> Le noter ici évite qu'on l'apprenne le jour d'une demande d'effacement.

---

## 8. Droits des personnes

| Droit | Comment il s'exerce | Qui traite | Délai |
|---|---|---|---|
| Information | `« … »` | `« … »` | — |
| Accès | `« … »` | `« … »` | `« 1 mois »` |
| Rectification | `« … »` | `« … »` | `« … »` |
| Effacement | `« … — et ce qui l'empêche, le cas échéant »` | `« … »` | `« … »` |
| Limitation | `« … »` | `« … »` | `« … »` |
| Portabilité | `« … / sans objet si la base légale n'est ni le contrat ni le consentement »` | `« … »` | `« … »` |
| Opposition | `« … »` | `« … »` | `« … »` |

**Mention d'information des personnes :** `« où elle est affichée, et son
contenu »`.

> Le droit d'accès et le droit à l'effacement doivent être **essayés avant la
> mise en service**. Ils figurent au [catalogue des cas de
> tests](../qualite/cas-de-tests.md) pour cette raison : ce sont les deux qu'on
> découvre impraticables le jour où quelqu'un les demande.

---

## 9. Analyse d'impact

| | |
|---|---|
| Une AIPD est-elle nécessaire ? | `« oui / non »` — voir [la grille](grille-aipd.md) |
| Si oui, où | `« conformite/aipd.md »` |
| Si non, pourquoi | `« … »` |

---

## 10. Suivi

| Date | Modification | Par |
|---|---|---|
| `« JJ/MM »` | `« création »` | `« … »` |

La fiche se relit **à chaque évolution qui touche aux données** : nouvelle
donnée collectée, nouveau destinataire, changement de durée. Une fiche à jour
est le seul moyen de répondre à un contrôle sans reconstituer l'histoire.
