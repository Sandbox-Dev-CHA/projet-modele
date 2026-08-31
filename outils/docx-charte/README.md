# La fabrique des documents Word chartés

Produit des `.docx` à la charte Altonéo depuis du JavaScript. Deux fichiers :

| Fichier | Rôle |
|---|---|
| `charte.js` | La charte : palette, styles, tableaux, encadrés, **schémas**. On n'y touche pas. |
| `trame.js` | Le contenu d'un document. C'est **lui** qu'on duplique et qu'on remplit. |

---

## S'en servir

```bash
cd outils/docx-charte
npm install
node trame.js          # produit TRAME-Guide-utilisateur.docx
```

Pour un document réel : copier `trame.js` sous un autre nom, remplacer les
emplacements `« … »`, et lancer `node mon-document.js`.

---

## Pourquoi un script plutôt que Word

Pour un document ponctuel, remplir le `.dotx` dans Word est plus rapide — c'est
la bonne façon de faire.

Le script devient rentable dès que le document sera **régénéré plusieurs fois**
(à chaque version de l'application), ou qu'il contient **beaucoup de tableaux** :
la mise en forme ne se refait jamais à la main, et deux documents produits à six
mois d'écart sont rigoureusement identiques.

---

## Ce que `charte.js` sait dessiner

Les schémas sont des **tableaux Word**, pas des images : le texte reste
sélectionnable, cherchable, et suit la police du document.

| Fonction | Ce qu'elle produit |
|---|---|
| `chaine([...])` | Des boîtes reliées par des flèches, sur une ligne — un enchaînement, un cycle de vie |
| `pile([...])` | Des couches empilées de haut en bas — une architecture |
| `emboitement([...])` | Un escalier de niveaux contenus les uns dans les autres |
| `legende([...])` | Une légende de couleurs sous un schéma |
| `figure(n, titre)` | Le titre de figure, à poser au-dessus |
| `tbl(colonnes, lignes)` | Un tableau à en-tête navy et lignes zébrées |
| `callout(titre, lignes)` | Un encadré « à retenir », filet de couleur à gauche |
| `contexte(qui, où)` | Le bandeau en tête d'une procédure |
| `step(texte, instance)` | Une étape numérotée (`stepsStart()` ouvre une série) |

---

## Deux pièges de mise en page

**Un tableau à lignes hétérogènes est mal aligné par Word.** Si un schéma décale
ses lignes, il lui faut une **grille fixe** (`columnWidths` + `columnSpan`) :
sans elle, Word invente le découpage. C'est déjà fait dans `emboitement`.

**Sans `cantSplit: true` sur une ligne, un encadré ou un schéma se coupe en deux
pages.** C'est déjà posé sur les blocs de la charte ; y penser pour tout nouveau
tableau qui doit rester d'un seul tenant.

---

## Relire le résultat

Il n'y a pas de LibreOffice sur les postes : l'export PDF passe par Word.

```powershell
$w = New-Object -ComObject Word.Application; $w.Visible = $false
$d = $w.Documents.Open("<chemin>\document.docx")
$d.Fields.Update()                       # met à jour le sommaire
$d.SaveAs2("<chemin>\document.docx")
$d.SaveAs([ref]"<chemin>\document.pdf", [ref]17)
$d.Close($false); $w.Quit()
```

Puis rendre les pages en images pour les relire réellement (`pdftoppm -jpeg`).
**C'est la seule vérification qui vaille** : un document qui se génère sans
erreur peut très bien être illisible.
