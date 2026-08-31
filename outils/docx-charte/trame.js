// TRAME de guide utilisateur — charte Altonéo, à recopier d'un projet à l'autre.
// Même charte que les guides « Gestion des actifs » et « Gestion de projets » :
// on ne redessine rien, on remplace les emplacements balisés « … ».
const fs = require("fs")
const C = require("./charte")
const {
  Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle,
  Table, TableRow, TableCell, WidthType, ShadingType,
  Header, Footer, PageNumber, LevelFormat, TableOfContents,
  NAVY, NAVY_MID, AZURE, DUSK, GOLD, TANGERINE, ALICE, JASMINE,
  SUCCESS, DANGER, SLATE, WHITE, INK, FONT, TW,
  p, rich, h1, h2, h3, bullet, bulletRich, tbl, callout, contexte, spacer, pagebreak,
  stepsStart, step, chaine, pile, emboitement, legende, figure,
} = C

// ── Conventions de la trame ───────────────────────────────────────────

/** Un emplacement à remplir : « … », repérable à l'œil et au Rechercher. */
const ph = (t) => [`« ${t} »`, { bold: true, color: TANGERINE }]

/** Paragraphe entièrement composé d'un emplacement à remplir. */
const trou = (t, o = {}) => rich([ph(t)], o)

/** Exemple, en gris et en italique : à supprimer une fois la place prise. */
const ex = (t, o = {}) => p(`Exemple — ${t}`, { italics: true, color: SLATE, size: 19, ...o })

/** Encadré de consigne. Il ne fait pas partie du guide : il se supprime. */
const consigne = (lignes) => callout("Comment remplir", lignes, TANGERINE)

const body = []
const A = (...x) => body.push(...x)

// ══════════════════════════════════════════════════════════════════════
//  PAGE DE GARDE
// ══════════════════════════════════════════════════════════════════════
const bandeau = new Table({
  columnWidths: [TW],
  width: { size: TW, type: WidthType.DXA },
  borders: {
    top: { style: BorderStyle.NONE, size: 0, color: "auto" },
    bottom: { style: BorderStyle.SINGLE, size: 24, color: GOLD },
    left: { style: BorderStyle.NONE, size: 0, color: "auto" },
    right: { style: BorderStyle.NONE, size: 0, color: "auto" },
    insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
    insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
  },
  rows: [new TableRow({
    cantSplit: true,
    children: [new TableCell({
      width: { size: TW, type: WidthType.DXA },
      shading: { type: ShadingType.CLEAR, fill: NAVY, color: "auto" },
      margins: { top: 900, bottom: 900, left: 400, right: 400 },
      children: [
        new Paragraph({
          spacing: { after: 120 },
          children: [new TextRun({ text: "IT SOLUTIONS · ALTONÉO", bold: true, size: 18, color: GOLD, characterSpacing: 60 })],
        }),
        new Paragraph({
          spacing: { after: 80 },
          children: [new TextRun({ text: "« Nom de l’application »", bold: true, size: 62, color: WHITE })],
        }),
        new Paragraph({
          spacing: { after: 0 },
          children: [new TextRun({ text: "Guide utilisateur", size: 34, color: JASMINE })],
        }),
      ],
    })],
  })],
})

const cover = [
  spacer(600),
  bandeau,
  spacer(500),
  trou("Une phrase : ce que le lecteur saura faire après avoir lu ce guide", { size: 26, color: TANGERINE, after: 400 }),
  tbl(
    [{ label: "Élément", w: 3000 }, { label: "Valeur", w: 6600, strongFirst: false }],
    [
      ["Objet", rich([ph("à quoi sert l’application, en une ligne")], { after: 0 })],
      ["Public", rich([ph("qui s’en sert — un ou plusieurs publics")], { after: 0 })],
      ["Version du guide", rich([ph("1.0 — jj mois aaaa")], { after: 0 })],
      ["Périmètre décrit", rich([ph("ce que ce guide couvre, et ce qu’il ne couvre pas")], { after: 0 })],
      ["Accès", rich([ph("adresses, et mode de connexion")], { after: 0 })],
      ["Ce qu’il remplace", rich([ph("l’outil, le tableur ou la pratique auxquels il succède")], { after: 0 })],
    ],
  ),
  spacer(400),
  p("Ce guide décrit l’application telle qu’elle fonctionne aujourd’hui. Les fonctions annoncées mais non encore actives sont regroupées au dernier chapitre, afin qu’aucune promesse ne se glisse dans les procédures.",
    { italics: true, color: SLATE, size: 20 }),
]

// ══════════════════════════════════════════════════════════════════════
//  MODE D'EMPLOI DE LA TRAME (à supprimer du guide final)
// ══════════════════════════════════════════════════════════════════════
A(
  h1("Mode d’emploi de cette trame"),
  callout("À supprimer avant diffusion", [
    "Cette page, ainsi que tous les encadrés orange « COMMENT REMPLIR » et la fiche de collecte en annexe C, font partie de l’outillage : ils ne doivent pas se retrouver dans le guide remis aux utilisateurs.",
  ], DANGER),
  spacer(200),

  h2("Les trois marques à repérer"),
  tbl(
    [{ label: "Marque", w: 2800 }, { label: "Ce que c’est", w: 3600, strongFirst: false }, { label: "Ce qu’on en fait", w: 3200, strongFirst: false }],
    [
      [rich([ph("texte")], { after: 0 }), "Un emplacement à remplir. En orange, entre chevrons.", "Remplacer par le contenu réel. Les chevrons disparaissent."],
      ["Encadré orange « COMMENT REMPLIR »", "Une consigne de rédaction : ce que la section doit contenir, et ce qu’elle doit éviter.", "Supprimer l’encadré une fois la section écrite."],
      [p("Exemple — en gris italique", { italics: true, color: SLATE, size: 19, after: 0 }), "Un modèle de formulation, tiré des guides existants.", "Supprimer, ou s’en inspirer et le réécrire."],
    ],
  ),
  spacer(240),

  h2("La marche à suivre"),
  p("Dans cet ordre : le contenu d’abord, la mise en forme ne bouge pas."),
  spacer(80),
  ...(() => { const s = stepsStart(); return [
    step("Enregistrer une copie du fichier au nom du projet, pour garder la trame intacte.", s),
    step("Remplir l’annexe C — la fiche de collecte. Tant qu’une ligne y est vide, le chapitre correspondant ne peut pas être écrit honnêtement.", s),
    step("Écrire les chapitres 1 à 4 : ils fixent le vocabulaire et les droits, dont tout le reste dépend.", s),
    step("Écrire le chapitre 5 (les écrans), puis le 6 (les procédures). Le 6 se relit toujours mieux quand le 5 est posé.", s),
    step("Renommer les libellés des schémas. Ils sont déjà dessinés : il n’y a que du texte à changer.", s),
    step("Supprimer cette page, les encadrés orange, les exemples gris et l’annexe C.", s),
    step("Mettre à jour le sommaire : clic droit dessus → « Mettre à jour les champs ».", s),
  ] })(),
  spacer(240),

  h2("Les chapitres, et ce qu’on peut retirer"),
  tbl(
    [{ label: "Chapitre", w: 3400 }, { label: "Obligatoire ?", w: 2000, strongFirst: false }, { label: "Remarque", w: 4200, strongFirst: false }],
    [
      ["1. Pourquoi cette application", "Oui", "Sans le « pourquoi », le lecteur subit l’outil au lieu de le comprendre."],
      ["2. Les notions à connaître", "Oui", "Le chapitre le plus rentable : la moitié des questions viennent d’un vocabulaire flottant."],
      ["3. Qui fait quoi", "Oui", "À adapter : certaines applications n’ont que deux profils, d’autres croisent rôles et fonctions."],
      ["4. Se repérer", "Oui", "Inclure « pourquoi un écran n’apparaît pas » : c’est la question la plus posée."],
      ["5. Les écrans en détail", "Oui", "Une section par module ou par grand écran. C’est le chapitre le plus long."],
      ["6. Les flux de travail", "Oui", "Les procédures pas à pas. Viser 8 à 15 procédures."],
      ["7. Récapitulatif des droits", "Si plusieurs profils", "À supprimer si l’application n’a qu’un seul type d’utilisateur."],
      ["8. Les règles à connaître", "Recommandé", "Les invariants que les utilisateurs prennent pour des bogues."],
      ["9. Ce qui n’est pas encore actif", "Recommandé", "Évite qu’une promesse ne se glisse dans une procédure."],
      ["Annexe A — Glossaire", "Recommandé", "Reprend et complète le chapitre 2."],
      ["Annexe B — Comment c’est construit", "Facultatif", "Pour les lecteurs techniques. À retirer d’un guide purement métier."],
      ["Annexe C — Fiche de collecte", "Non", "Outillage. Se supprime toujours."],
    ],
  ),
  spacer(240),

  h2("Les règles de style de la collection"),
  bulletRich([["Dire pourquoi, pas seulement comment", { bold: true }], [". Une règle expliquée est une règle respectée ; une règle assénée est contournée."]]),
  bulletRich([["Une idée par paragraphe", { bold: true }], [", et des paragraphes courts. Le guide se lit debout, devant un écran."]]),
  bulletRich([["Pas de conditionnel sur ce qui existe", { bold: true }], [". Ce qui n’est pas livré va au chapitre 9, jamais dans une procédure."]]),
  bulletRich([["Nommer les écrans exactement comme ils s’appellent", { bold: true }], [" dans l’application, majuscules comprises."]]),
  bulletRich([["Les schémas se dessinent en tableaux", { bold: true }], [", pas en images collées : le texte reste sélectionnable, cherchable, et suit la police du document."]]),
  bulletRich([["Ne jamais promettre ce que les droits interdisent", { bold: true }], [" : une procédure doit préciser QUI la mène."]]),
  pagebreak(),
)

// ── Sommaire ──────────────────────────────────────────────────────────
A(
  h1("Sommaire"),
  p("Pour actualiser ce sommaire dans Word : clic droit dessus, puis « Mettre à jour les champs ».",
    { italics: true, color: SLATE, size: 19, after: 200 }),
  new TableOfContents("Sommaire", { hyperlink: true, headingStyleRange: "1-3" }),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  1
// ══════════════════════════════════════════════════════════════════════
A(
  h1("1. Pourquoi cette application"),
  consigne([
    "Trois paragraphes au plus. Situer le contexte métier, puis dire ce qui posait problème AVANT — c’est ce qui rend la suite compréhensible. Éviter la liste de fonctionnalités : elle arrive au chapitre 5.",
    "Le tableau ci-dessous est le cœur du chapitre : trois enjeux, ce que l’application met à la place, et ce que ça change concrètement au quotidien.",
  ]),
  spacer(160),
  trou("Le contexte : qui est le service ou l’entreprise concernée, ce qu’elle fait, et sur quel volume"),
  trou("Ce qui posait problème avant, en une ou deux phrases"),
  spacer(120),
  tbl(
    [{ label: "Ce qui posait problème", w: 2800 }, { label: "Ce que l’application met à la place", w: 3600, strongFirst: false }, { label: "Ce que ça change au quotidien", w: 3200, strongFirst: false }],
    [
      [rich([ph("problème 1")], { after: 0 }), rich([ph("la réponse apportée")], { after: 0 }), rich([ph("l’effet concret")], { after: 0 })],
      [rich([ph("problème 2")], { after: 0 }), rich([ph("la réponse apportée")], { after: 0 }), rich([ph("l’effet concret")], { after: 0 })],
      [rich([ph("problème 3")], { after: 0 }), rich([ph("la réponse apportée")], { after: 0 }), rich([ph("l’effet concret")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("1.1 « Le fil conducteur de l’application »"),
  consigne([
    "Un schéma en chaîne : les grandes étapes que l’application fait traverser à son objet principal (un dossier, un projet, un actif, une demande). Trois à six boîtes, pas plus.",
    "Il n’y a que les libellés à changer : le dessin est déjà en place.",
  ]),
  spacer(140),
  figure(1, "« ce que l’application fait traverser, du début à la fin »"),
  chaine([
    { titre: "« ÉTAPE 1 »", legende: "« ce qui s’y passe »", fill: NAVY },
    { titre: "« ÉTAPE 2 »", legende: "« ce qui s’y passe »", fill: NAVY_MID },
    { titre: "« ÉTAPE 3 »", legende: "« ce qui s’y passe »", fill: AZURE },
    { titre: "« ÉTAPE 4 »", legende: "« ce qui s’y passe »", fill: DUSK },
    { titre: "« ÉTAPE 5 »", legende: "« ce qui s’y passe »", fill: TANGERINE },
  ]),
  spacer(140),
  trou("Ce que le schéma ne dit pas : quelles étapes sont séquentielles, lesquelles sont transverses"),
  spacer(200),

  h2("1.2 Ce qui est volontairement hors périmètre"),
  consigne([
    "Deux à quatre points. Dire ce que l’application NE FAIT PAS et où cela se passe. C’est ce qui évite les tickets « il manque… ».",
  ]),
  spacer(140),
  bulletRich([ph("le sujet hors périmètre"), [" — ", {}], ["« où il est traité à la place »", { bold: true, color: TANGERINE }]]),
  bulletRich([ph("le sujet hors périmètre"), [" — ", {}], ["« où il est traité à la place »", { bold: true, color: TANGERINE }]]),
  spacer(160),
  callout("À retenir", [
    "« Le principe directeur de l’application, en trois ou quatre lignes. C’est l’encadré que le lecteur retiendra du chapitre — celui qui explique la plupart des choix de conception. »",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  2
// ══════════════════════════════════════════════════════════════════════
A(
  h1("2. Les notions à connaître"),
  consigne([
    "Le vocabulaire d’abord, l’emboîtement ensuite. Ne définir que les termes que l’application emploie à l’écran : un glossaire de concepts généraux n’aide personne.",
    "Dix à quinze lignes suffisent. Les termes rares vont à l’annexe A.",
  ]),
  spacer(160),

  h2("2.1 Le vocabulaire"),
  tbl(
    [{ label: "Terme", w: 2400 }, { label: "Ce que c’est", w: 7200, strongFirst: false }],
    [
      [rich([ph("terme")], { after: 0 }), rich([ph("définition en une ou deux phrases, dans les mots du métier")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
    ],
  ),
  spacer(140),
  ex("« Action — une grande étape du projet. Elle porte le budget et se découpe en tâches. »"),
  spacer(240),

  h2("2.2 « L’emboîtement des objets »"),
  consigne([
    "À garder si l’application manipule des objets contenus les uns dans les autres — c’est presque toujours le cas. Ce schéma explique à lui seul les cascades, les calculs et les héritages.",
    "Sous le schéma, énoncer les deux ou trois conséquences pratiques : ce qui descend, ce qui remonte.",
  ]),
  spacer(140),
  figure(2, "« l’emboîtement des objets »"),
  emboitement([
    { titre: "« NIVEAU 1 »", legende: "« ce qu’il porte »", fill: NAVY, color: WHITE, color2: ALICE, filet: GOLD },
    { titre: "« NIVEAU 2 »", legende: "« ce qu’il porte »", fill: NAVY_MID, color: WHITE, color2: ALICE, filet: GOLD },
    { titre: "« NIVEAU 3 »", legende: "« ce qu’il porte »", fill: AZURE, color: WHITE, color2: ALICE, filet: JASMINE },
    { titre: "« NIVEAU 4 »", legende: "« ce qu’il porte »", fill: ALICE, color: NAVY, color2: "3B4757", filet: TANGERINE },
  ]),
  spacer(160),
  p("Deux conséquences, que l’on retrouvera partout dans ce guide :"),
  bulletRich([ph("ce qui descend d’un niveau à l’autre"), [" ;", {}]]),
  bulletRich([ph("ce qui remonte, et n’est donc jamais saisi directement"), ["."]]),
  spacer(240),

  h2("2.3 « La règle de calcul, ou l’état d’un objet »"),
  consigne([
    "Section optionnelle, mais très utile dès qu’une valeur est CALCULÉE et non saisie (un avancement, un total, un statut). Dire à quel niveau on saisit, et à quel niveau on lit.",
    "Le cycle de vie se dessine avec le schéma ci-dessous : trois ou quatre états, et les sorties possibles en légende.",
  ]),
  spacer(140),
  figure(3, "« le cycle de vie de … »"),
  chaine([
    { titre: "« ÉTAT INITIAL »", legende: "« comment on y entre »", fill: JASMINE, color: NAVY, color2: NAVY_MID },
    { titre: "« ÉTAT INTERMÉDIAIRE »", legende: "« qui décide »", fill: AZURE },
    { titre: "« ÉTAT FINAL »", legende: "« ce que ça déclenche »", fill: SUCCESS },
  ]),
  spacer(100),
  legende([
    { fill: JASMINE, label: "« ouvert à tous »" },
    { fill: AZURE, label: "« décision »" },
    { fill: SUCCESS, label: "« aboutissement »" },
    { fill: SLATE, label: "« sorties : … »" },
  ]),
  spacer(200),
  callout("Pourquoi ce choix", [
    "« L’explication de la règle. Un encadré “pourquoi” placé juste après une règle contre-intuitive évite dix questions. »",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  3
// ══════════════════════════════════════════════════════════════════════
A(
  h1("3. Qui fait quoi"),
  consigne([
    "Décrire d’abord D’OÙ VIENT un droit — c’est là que se logent les surprises : un rôle, une appartenance, un métier, une étiquette posée sur un objet précis. Puis seulement lister les profils.",
    "Si l’application n’a qu’une seule source de droit, supprimer le schéma et garder le tableau des profils.",
  ]),
  spacer(160),

  h2("3.1 D’où vient un droit"),
  figure(4, "« d’où vient ce que vous avez le droit de faire »"),
  chaine([
    { titre: "« SOURCE 1 »", legende: "« portée »", fill: NAVY },
    { titre: "« SOURCE 2 »", legende: "« portée »", fill: NAVY_MID },
    { titre: "« SOURCE 3 »", legende: "« portée »", fill: AZURE },
    { titre: "« SOURCE 4 »", legende: "« portée »", fill: TANGERINE },
  ], { signe: "+" }),
  spacer(160),
  tbl(
    [{ label: "Source", w: 2400 }, { label: "Ce qu’elle porte", w: 4000, strongFirst: false }, { label: "Où elle se donne", w: 3200, strongFirst: false }],
    [
      [rich([ph("source")], { after: 0 }), rich([ph("les droits qu’elle ouvre")], { after: 0 }), rich([ph("l’écran, et qui l’attribue")], { after: 0 })],
      [rich([ph("source")], { after: 0 }), rich([ph("les droits qu’elle ouvre")], { after: 0 }), rich([ph("l’écran, et qui l’attribue")], { after: 0 })],
      [rich([ph("source")], { after: 0 }), rich([ph("les droits qu’elle ouvre")], { after: 0 }), rich([ph("l’écran, et qui l’attribue")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("3.2 Les profils"),
  tbl(
    [{ label: "Profil", w: 2200 }, { label: "Portée", w: 1600, strongFirst: false, align: AlignmentType.CENTER }, { label: "Ce qu’il ouvre", w: 5800, strongFirst: false }],
    [
      [rich([ph("profil")], { after: 0 }), rich([ph("globale / locale")], { after: 0 }), rich([ph("ce qu’il peut faire, et ce qu’il ne peut pas")], { after: 0 })],
      [rich([ph("profil")], { after: 0 }), rich([ph("globale / locale")], { after: 0 }), rich([ph("ce qu’il peut faire")], { after: 0 })],
      [rich([ph("profil")], { after: 0 }), rich([ph("globale / locale")], { after: 0 }), rich([ph("ce qu’il peut faire")], { after: 0 })],
      [rich([ph("profil")], { after: 0 }), rich([ph("globale / locale")], { after: 0 }), rich([ph("ce qu’il peut faire")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("3.3 « Ce qu’un profil ne voit jamais »"),
  consigne([
    "Section à garder dès qu’une information est réservée à une partie des utilisateurs. Dire QUOI, et surtout POURQUOI — une restriction expliquée n’est pas vécue comme une brimade.",
    "Préciser, si c’est le cas, que la donnée n’est pas seulement masquée à l’écran mais pas transmise du tout : un écran vide n’est alors pas un bogue.",
  ]),
  spacer(140),
  tbl(
    [{ label: "Information", w: 3400 }, { label: "Pourquoi elle est réservée", w: 6200, strongFirst: false }],
    [
      [rich([ph("l’information")], { after: 0 }), rich([ph("la raison, en une phrase")], { after: 0 })],
      [rich([ph("l’information")], { after: 0 }), rich([ph("la raison")], { after: 0 })],
    ],
  ),
  spacer(200),
  callout("Le cas qui revient toujours", [
    "« La confusion la plus fréquente sur les droits de cette application, et sa résolution en trois lignes. »",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  4
// ══════════════════════════════════════════════════════════════════════
A(
  h1("4. Se repérer dans l’application"),

  h2("4.1 La première connexion"),
  consigne([
    "Quatre étapes au plus, et la ligne « rien ne s’affiche ? » à la fin : c’est le premier appel au support de tout déploiement.",
  ]),
  spacer(140),
  tbl(
    [{ label: "Étape", w: 2600 }, { label: "Ce qui se passe", w: 7000, strongFirst: false }],
    [
      ["Ouvrir l’adresse", rich([ph("ce que voit l’utilisateur")], { after: 0 })],
      ["S’authentifier", rich([ph("le mode de connexion — SSO, invitation, lien…")], { after: 0 })],
      ["Arriver sur…", rich([ph("l’écran d’accueil, et ce qu’il contient")], { after: 0 })],
      ["Rien ne s’affiche ?", rich([ph("la cause la plus probable, et qui la corrige")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("4.2 L’anatomie de l’écran"),
  consigne([
    "Décrire les zones dans l’ordre où l’œil les rencontre. Pour la navigation, un tableau « bloc / entrées / qui la voit » vaut mieux qu’une liste : il répond d’avance à la question du §4.3.",
  ]),
  h3("La navigation"),
  tbl(
    [{ label: "Bloc", w: 2400 }, { label: "Entrées", w: 4400, strongFirst: false }, { label: "Qui la voit", w: 2800, strongFirst: false }],
    [
      [rich([ph("bloc")], { after: 0 }), rich([ph("les écrans qu’il contient")], { after: 0 }), rich([ph("le ou les profils")], { after: 0 })],
      [rich([ph("bloc")], { after: 0 }), rich([ph("les écrans")], { after: 0 }), rich([ph("le ou les profils")], { after: 0 })],
      [rich([ph("bloc")], { after: 0 }), rich([ph("les écrans")], { after: 0 }), rich([ph("le ou les profils")], { after: 0 })],
    ],
  ),
  spacer(200),
  h3("L’en-tête"),
  bulletRich([ph("élément"), [" — ", {}], ["« ce qu’il fait »", { bold: true, color: TANGERINE }]]),
  bulletRich([ph("élément"), [" — ", {}], ["« ce qu’il fait »", { bold: true, color: TANGERINE }]]),
  bulletRich([ph("élément"), [" — ", {}], ["« ce qu’il fait »", { bold: true, color: TANGERINE }]]),
  spacer(240),

  h2("4.3 Pourquoi un écran n’apparaît pas"),
  consigne([
    "Section à ne jamais supprimer. Une entrée absente est perçue comme une panne ; ce tableau la transforme en règle comprise. Une ligne par cause, avec le geste correspondant.",
  ]),
  spacer(140),
  tbl(
    [{ label: "Ce que vous constatez", w: 3000 }, { label: "Raison probable", w: 3400, strongFirst: false }, { label: "Ce qu’il faut faire", w: 3200, strongFirst: false }],
    [
      [rich([ph("l’écran ou le bouton absent")], { after: 0 }), rich([ph("la cause")], { after: 0 }), rich([ph("le geste, et qui le fait")], { after: 0 })],
      [rich([ph("l’écran absent")], { after: 0 }), rich([ph("la cause")], { after: 0 }), rich([ph("le geste")], { after: 0 })],
      [rich([ph("l’écran absent")], { after: 0 }), rich([ph("la cause")], { after: 0 }), rich([ph("le geste")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("4.4 « Essayer sans rien casser »"),
  consigne([
    "À garder s’il existe un bac à sable, un jeu de démonstration ou un mode découverte. À supprimer sinon — ne jamais inventer un filet de sécurité qui n’existe pas.",
  ]),
  spacer(140),
  trou("Ce qui permet d’essayer sans conséquence, et comment y entrer et en sortir"),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  5
// ══════════════════════════════════════════════════════════════════════
A(
  h1("5. Les écrans, en détail"),
  consigne([
    "Le chapitre le plus long : une section par module ou par grand écran. Pour chacun, dans cet ordre — à quoi il sert, ce qu’on y trouve (tableau), les règles particulières (encadré).",
    "Dupliquer le gabarit ci-dessous autant de fois que nécessaire. Décrire ce que fait l’écran, pas la position des boutons : une capture périme, une explication non.",
  ]),
  spacer(200),

  h2("5.1 « Nom de l’écran »"),
  trou("À quoi sert cet écran, et pour qui — deux ou trois phrases"),
  spacer(120),
  tbl(
    [{ label: "Ce qu’on y trouve", w: 2800 }, { label: "Détail", w: 4400, strongFirst: false }, { label: "Qui écrit", w: 2400, strongFirst: false }],
    [
      [rich([ph("élément")], { after: 0 }), rich([ph("ce qu’il contient, ce qu’il permet")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("élément")], { after: 0 }), rich([ph("détail")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("élément")], { after: 0 }), rich([ph("détail")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("élément")], { after: 0 }), rich([ph("détail")], { after: 0 }), rich([ph("profil")], { after: 0 })],
    ],
  ),
  spacer(160),
  h3("« La règle particulière de cet écran »"),
  trou("Ce qui surprend, et l’explication qui le rend évident"),
  spacer(120),
  callout("À retenir", [
    "« Ce qu’il faut avoir compris de cet écran avant de passer au suivant. »",
  ]),
  spacer(240),

  h2("5.2 « Nom de l’écran »"),
  consigne([
    "Répéter le gabarit du §5.1. Quand un écran a des onglets, les lister en tableau — « onglet / ce qu’on y fait / qui écrit » — plutôt qu’en sous-sections : le lecteur cherche un onglet, pas un chapitre.",
  ]),
  spacer(140),
  trou("À quoi sert cet écran"),
  spacer(120),
  tbl(
    [{ label: "Onglet", w: 2400 }, { label: "Ce qu’on y fait", w: 4800, strongFirst: false }, { label: "Qui écrit", w: 2400, strongFirst: false }],
    [
      [rich([ph("onglet")], { after: 0 }), rich([ph("ce qu’on y fait")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("onglet")], { after: 0 }), rich([ph("ce qu’on y fait")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("onglet")], { after: 0 }), rich([ph("ce qu’on y fait")], { after: 0 }), rich([ph("profil")], { after: 0 })],
      [rich([ph("onglet")], { after: 0 }), rich([ph("ce qu’on y fait")], { after: 0 }), rich([ph("profil")], { after: 0 })],
    ],
  ),
  spacer(240),

  h2("5.3 « Un processus interne à décrire en schéma »"),
  consigne([
    "Dès qu’un enchaînement compte plus de deux étapes et qu’un ordre est imposé, le dessiner. Le schéma en chaîne ci-dessous sert aussi bien à un pipeline de validation qu’à un parcours de traitement.",
  ]),
  spacer(140),
  figure(5, "« le déroulement de … »"),
  chaine([
    { titre: "« ÉTAPE 1 »", legende: "« ce qu’on y vérifie »", fill: AZURE },
    { titre: "« ÉTAPE 2 »", legende: "« qui valide »", fill: NAVY_MID },
    { titre: "« ÉTAPE 3 »", legende: "« ce que ça déclenche »", fill: SUCCESS },
  ]),
  spacer(140),
  callout("La règle d’ordre", [
    "« Ce qui est refusé, et pourquoi ce refus est une garantie plutôt qu’une gêne. »",
  ], DANGER),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  6
// ══════════════════════════════════════════════════════════════════════
A(
  h1("6. Les flux de travail"),
  consigne([
    "Huit à quinze procédures, dans l’ordre où elles se présentent dans la vie réelle — pas dans l’ordre des menus.",
    "Chacune commence par le bandeau QUI / OÙ : sans lui, un lecteur suit une procédure qu’il n’a pas le droit d’exécuter et croit à une panne.",
    "Les étapes se numérotent, une action par étape, à l’impératif. Un encadré à la fin quand un piège attend le lecteur.",
  ]),
  spacer(200),

  h2("6.1 « Intitulé de la procédure, à l’infinitif »"),
  contexte("« profil(s) autorisé(s) »", "« menu → sous-menu → onglet »"),
  spacer(140),
  ...(() => { const s = stepsStart(); return [
    step("« Première action, à l’impératif. »", s),
    step("« Deuxième action. »", s),
    step("« Troisième action. »", s),
    step("« Quatrième action. »", s),
    step("« Cinquième action, et ce qu’on obtient au bout. »", s),
  ] })(),
  spacer(140),
  callout("« Le piège de cette procédure »", [
    "« Ce que le lecteur va tenter et qui ne marchera pas, avec la raison. »",
  ]),
  spacer(240),

  h2("6.2 « Intitulé de la procédure »"),
  contexte("« profil(s) autorisé(s) »", "« chemin dans l’application »"),
  spacer(140),
  ...(() => { const s = stepsStart(); return [
    step("« Première action. »", s),
    step("« Deuxième action. »", s),
    step("« Troisième action. »", s),
    step("« Quatrième action. »", s),
  ] })(),
  spacer(240),

  h2("6.3 « Intitulé de la procédure »"),
  contexte("« profil(s) autorisé(s) »", "« chemin dans l’application »"),
  spacer(140),
  ...(() => { const s = stepsStart(); return [
    step("« Première action. »", s),
    step("« Deuxième action. »", s),
    step("« Troisième action. »", s),
    step("« Quatrième action. »", s),
  ] })(),
  spacer(200),
  ex("« Ajouter une action, puis la découper en tâches » — l’intitulé dit le résultat, pas le clic."),
  spacer(160),
  consigne([
    "Dupliquer le bloc §6.x autant de fois que de procédures. Garder l’ordre chronologique du métier : cadrer, puis produire, puis contrôler, puis clore.",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  7
// ══════════════════════════════════════════════════════════════════════
A(
  h1("7. Qui peut faire quoi — récapitulatif"),
  consigne([
    "Une ligne par geste réellement discriminant : si tous les profils ont la même colonne, la ligne n’apprend rien et se supprime.",
    "Garder la légende à cinq symboles au plus. Ajouter ou retirer des colonnes selon le nombre de profils — les largeurs se répartissent automatiquement.",
  ]),
  spacer(160),
  rich([
    ["Légende : ", { bold: true, size: 19 }],
    ["● oui  ·  ○ consultation seule  ·  — non concerné ou masqué  ·  ", { size: 19 }],
    ["« symbole »", { bold: true, size: 19, color: TANGERINE }],
    [" « ce qu’il signifie ».", { size: 19 }],
  ], { after: 160 }),
  tbl(
    [
      { label: "Domaine", w: 3600 },
      { label: "« Profil 1 »", w: 1500, strongFirst: false, align: AlignmentType.CENTER },
      { label: "« Profil 2 »", w: 1500, strongFirst: false, align: AlignmentType.CENTER },
      { label: "« Profil 3 »", w: 1500, strongFirst: false, align: AlignmentType.CENTER },
      { label: "« Profil 4 »", w: 1500, strongFirst: false, align: AlignmentType.CENTER },
    ],
    [
      [rich([ph("geste 1")], { after: 0 }), "●", "●", "○", "—"],
      [rich([ph("geste 2")], { after: 0 }), "●", "○", "—", "—"],
      [rich([ph("geste 3")], { after: 0 }), "●", "●", "●", "○"],
      [rich([ph("geste 4")], { after: 0 }), "●", "—", "—", "—"],
      [rich([ph("geste 5")], { after: 0 }), "●", "●", "●", "●"],
      [rich([ph("geste 6")], { after: 0 }), "●", "●", "—", "—"],
      [rich([ph("geste 7")], { after: 0 }), "●", "○", "○", "○"],
      [rich([ph("geste 8")], { after: 0 }), "●", "—", "—", "—"],
    ],
  ),
  spacer(200),
  callout("Les nuances à signaler", [
    "« Les deux ou trois exceptions que le tableau ne peut pas porter : un droit qui dépend d’une désignation, d’une appartenance ou d’un état de l’objet. »",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  8
// ══════════════════════════════════════════════════════════════════════
A(
  h1("8. Les règles à connaître"),
  consigne([
    "Les invariants : ce que l’application refuse toujours, ce qu’elle calcule et qu’on ne peut pas écrire, ce qui est irréversible. Ce sont eux que les utilisateurs signalent comme des bogues.",
    "Une règle par sous-titre, deux à quatre phrases. Toujours donner la raison : c’est ce qui fait accepter la contrainte. Cinq à huit règles.",
  ]),
  spacer(200),

  h2("8.1 « L’énoncé de la règle, en une phrase »"),
  trou("Ce que fait l’application, ce qu’elle refuse, et pourquoi c’est voulu"),
  spacer(160),

  h2("8.2 « L’énoncé de la règle »"),
  trou("Ce que fait l’application, et pourquoi"),
  spacer(160),

  h2("8.3 « L’énoncé de la règle »"),
  trou("Ce que fait l’application, et pourquoi"),
  spacer(160),

  h2("8.4 « L’énoncé de la règle »"),
  trou("Ce que fait l’application, et pourquoi"),
  spacer(160),

  h2("8.5 « L’énoncé de la règle »"),
  trou("Ce que fait l’application, et pourquoi"),
  spacer(200),
  ex("« Annuler et supprimer ne se remplacent pas » — un titre qui énonce la règle vaut mieux qu’un titre qui annonce le sujet."),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  9
// ══════════════════════════════════════════════════════════════════════
A(
  h1("9. Ce que l’application ne fait pas encore"),
  consigne([
    "Regrouper ici tout ce qui est prévu mais non livré. C’est ce qui permet aux chapitres 5 et 6 de ne parler qu’au présent.",
    "Trois colonnes : le sujet, l’état RÉEL aujourd’hui, ce qui manque. Ne jamais annoncer de date — un guide ne tient pas un calendrier.",
  ]),
  spacer(160),
  tbl(
    [{ label: "Sujet", w: 2800 }, { label: "État aujourd’hui", w: 3600, strongFirst: false }, { label: "Ce qui manque", w: 3200, strongFirst: false }],
    [
      [rich([ph("sujet")], { after: 0 }), rich([ph("ce qui fonctionne déjà, dit honnêtement")], { after: 0 }), rich([ph("le raccordement ou la brique absente")], { after: 0 })],
      [rich([ph("sujet")], { after: 0 }), rich([ph("état actuel")], { after: 0 }), rich([ph("ce qui manque")], { after: 0 })],
      [rich([ph("sujet")], { after: 0 }), rich([ph("état actuel")], { after: 0 }), rich([ph("ce qui manque")], { after: 0 })],
    ],
  ),
  spacer(240),
  callout("Comment lire ce chapitre", [
    "« Rappeler que ces limites ne sont pas des pannes : ce sont des raccordements à venir. Et qu’une ligne levée quitte ce chapitre pour rejoindre les procédures. »",
  ]),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  ANNEXE A
// ══════════════════════════════════════════════════════════════════════
A(
  h1("Annexe A — Glossaire"),
  consigne([
    "Reprend les termes du chapitre 2 et y ajoute ceux qui n’y avaient pas leur place. Par ordre alphabétique — c’est une annexe de consultation, pas de lecture.",
  ]),
  spacer(160),
  tbl(
    [{ label: "Terme", w: 2600 }, { label: "Définition", w: 7000, strongFirst: false }],
    [
      [rich([ph("terme")], { after: 0 }), rich([ph("définition, en une phrase")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
      [rich([ph("terme")], { after: 0 }), rich([ph("définition")], { after: 0 })],
    ],
  ),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  ANNEXE B
// ══════════════════════════════════════════════════════════════════════
A(
  h1("Annexe B — Comment c’est construit"),
  consigne([
    "Annexe facultative, pour les lecteurs techniques. La retirer d’un guide purement métier.",
    "Ne pas y mettre de secret d’exploitation : ni adresse interne précise, ni port, ni nom de compte de service. Un guide circule.",
  ]),
  spacer(140),
  figure(6, "« les couches traversées par une page »"),
  pile([
    { titre: "« COUCHE 1 »", legende: "« ce qu’elle fait »", fill: NAVY },
    { titre: "« COUCHE 2 »", legende: "« ce qu’elle fait »", fill: NAVY_MID },
    { titre: "« COUCHE 3 »", legende: "« ce qu’elle fait »", fill: AZURE },
    { titre: "« COUCHE 4 »", legende: "« ce qu’elle fait »", fill: DUSK },
  ]),
  spacer(200),
  tbl(
    [{ label: "Point", w: 2800 }, { label: "Ce qu’il faut en retenir", w: 6800, strongFirst: false }],
    [
      ["L’identité", rich([ph("comment on est authentifié, et ce que l’application ne détient pas")], { after: 0 })],
      ["Les droits", rich([ph("où ils sont vérifiés — côté serveur, jamais à l’écran seul")], { after: 0 })],
      ["Le cloisonnement", rich([ph("ce qui sépare les données, et ce qui n’est lu qu’en lecture seule")], { after: 0 })],
      ["Les intégrations", rich([ph("ce qui vient d’ailleurs, et n’est donc pas recopié")], { after: 0 })],
      ["Les environnements", rich([ph("recette et production, et ce qui distingue les deux")], { after: 0 })],
    ],
  ),
  pagebreak(),
)

// ══════════════════════════════════════════════════════════════════════
//  ANNEXE C — FICHE DE COLLECTE
// ══════════════════════════════════════════════════════════════════════
A(
  h1("Annexe C — Fiche de collecte"),
  callout("Outillage — à supprimer du guide final", [
    "Cette annexe ne s’adresse pas au lecteur du guide : elle sert à rassembler la matière avant d’écrire. Une case vide ici, c’est un chapitre qu’on ne pourra pas écrire sans inventer.",
  ], DANGER),
  spacer(200),
  tbl(
    [{ label: "Ce qu’il faut savoir", w: 3600 }, { label: "Réponse", w: 4400, strongFirst: false }, { label: "Sert au", w: 1600, strongFirst: false, align: AlignmentType.CENTER }],
    [
      ["Nom exact de l’application, tel qu’il s’affiche", p("…", { bold: true, color: TANGERINE, after: 0 }), "Garde"],
      ["Adresses d’accès (recette, production)", p("…", { bold: true, color: TANGERINE, after: 0 }), "Garde"],
      ["Mode de connexion", p("…", { bold: true, color: TANGERINE, after: 0 }), "§4.1"],
      ["Ce que l’application remplace", p("…", { bold: true, color: TANGERINE, after: 0 }), "§1"],
      ["Les 3 problèmes qu’elle résout", p("…", { bold: true, color: TANGERINE, after: 0 }), "§1"],
      ["Ce qui est hors périmètre", p("…", { bold: true, color: TANGERINE, after: 0 }), "§1.2"],
      ["Les objets métier, et leur emboîtement", p("…", { bold: true, color: TANGERINE, after: 0 }), "§2"],
      ["Les valeurs calculées (jamais saisies)", p("…", { bold: true, color: TANGERINE, after: 0 }), "§2.3"],
      ["Les cycles de vie (états et transitions)", p("…", { bold: true, color: TANGERINE, after: 0 }), "§2.3"],
      ["Les sources de droits", p("…", { bold: true, color: TANGERINE, after: 0 }), "§3.1"],
      ["La liste des profils, et qui les attribue", p("…", { bold: true, color: TANGERINE, after: 0 }), "§3.2"],
      ["Ce qui est réservé, et pourquoi", p("…", { bold: true, color: TANGERINE, after: 0 }), "§3.3"],
      ["L’arborescence de navigation", p("…", { bold: true, color: TANGERINE, after: 0 }), "§4.2"],
      ["Les causes d’un écran absent", p("…", { bold: true, color: TANGERINE, after: 0 }), "§4.3"],
      ["Bac à sable, ou jeu de démonstration", p("…", { bold: true, color: TANGERINE, after: 0 }), "§4.4"],
      ["La liste des écrans, avec leurs onglets", p("…", { bold: true, color: TANGERINE, after: 0 }), "§5"],
      ["Les 8 à 15 gestes les plus fréquents", p("…", { bold: true, color: TANGERINE, after: 0 }), "§6"],
      ["Les gestes discriminants par profil", p("…", { bold: true, color: TANGERINE, after: 0 }), "§7"],
      ["Les refus et les calculs imposés", p("…", { bold: true, color: TANGERINE, after: 0 }), "§8"],
      ["Les actions irréversibles", p("…", { bold: true, color: TANGERINE, after: 0 }), "§8"],
      ["Ce qui est annoncé mais non livré", p("…", { bold: true, color: TANGERINE, after: 0 }), "§9"],
      ["Les couches techniques", p("…", { bold: true, color: TANGERINE, after: 0 }), "Annexe B"],
    ],
  ),
  spacer(240),
  callout("Où trouver ces réponses sans réunion", [
    "Dans le dépôt : le fichier de rôles et de droits partagés, les migrations de base de données (leurs en-têtes portent souvent la décision et sa raison), la définition de la navigation, et les guides déjà écrits — en vérifiant qu’ils n’ont pas pris de retard sur le code.",
    "Ce qui n’est écrit nulle part — un arbitrage, une limite assumée, une intégration en attente — se demande, et ne s’invente jamais.",
  ]),
  spacer(300),
  p("— Fin de la trame —", { align: AlignmentType.CENTER, color: SLATE, italics: true }),
)

// ══════════════════════════════════════════════════════════════════════
//  DOCUMENT
// ══════════════════════════════════════════════════════════════════════
const doc = new Document({
  creator: "IT Solutions / Altonéo",
  title: "Trame — Guide utilisateur",
  description: "Trame réutilisable de guide utilisateur, charte Altonéo.",
  styles: {
    default: {
      document: { run: { font: FONT, size: 21, color: INK }, paragraph: { spacing: { line: 276 } } },
    },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 40, bold: true, color: NAVY },
        paragraph: {
          spacing: { before: 240, after: 200 },
          keepNext: true, keepLines: true,
          border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 8 } },
        },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 28, bold: true, color: AZURE },
        paragraph: { spacing: { before: 320, after: 140 }, keepNext: true, keepLines: true },
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 23, bold: true, color: NAVY_MID },
        paragraph: { spacing: { before: 220, after: 100 }, keepNext: true, keepLines: true },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: "puces",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 400, hanging: 240 } }, run: { color: GOLD, size: 21 } },
        }],
      },
      {
        reference: "etapes",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.START,
          style: { paragraph: { indent: { left: 440, hanging: 300 } }, run: { color: AZURE, bold: true, size: 21 } },
        }],
      },
    ],
  },
  sections: [
    {
      properties: { page: { margin: { top: 1134, right: 1134, bottom: 1134, left: 1134 } } },
      children: cover,
    },
    {
      properties: {
        page: { margin: { top: 1134, right: 1134, bottom: 1134, left: 1134, header: 680, footer: 620 } },
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { after: 0 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD, space: 6 } },
            children: [new TextRun({ text: "« Nom de l’application » — Guide utilisateur", size: 17, color: NAVY, characterSpacing: 20 })],
          })],
        }),
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            spacing: { before: 60 },
            children: [
              new TextRun({ text: "IT Solutions / Altonéo", size: 16, color: SLATE }),
              new TextRun({ text: "\t\t", size: 16 }),
              new TextRun({ text: "Page ", size: 16, color: SLATE }),
              new TextRun({ children: [PageNumber.CURRENT], size: 16, color: NAVY, bold: true }),
              new TextRun({ text: " sur ", size: 16, color: SLATE }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 16, color: SLATE }),
            ],
          })],
        }),
      },
      children: body,
    },
  ],
})

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync("TRAME-Guide-utilisateur.docx", buf)
  console.log("OK —", buf.length, "octets")
})
