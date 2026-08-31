// Charte Altonéo / IT Solutions — helpers de mise en page pour le guide Word.
// Palette reprise de altoneo-charting/tailwind-preset.cjs (échelle `altoneo`),
// identique à celle du guide « Gestion des actifs » : les deux documents doivent
// pouvoir être posés côte à côte sans qu'on voie la couture.
const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  PageBreak, TableOfContents, Header, Footer, PageNumber, LevelFormat,
  VerticalAlign,
} = require("docx")

// ── Charte ────────────────────────────────────────────────────────────
const NAVY = "1C284D"        // PANTONE 540C — navy primaire (altoneo-800)
const NAVY_DARK = "131C36"   // navy foncé (altoneo-900)
const NAVY_MID = "253A6B"    // navy intermédiaire (altoneo-700)
const AZURE = "2D519F"       // PANTONE 2145C — steel azure (altoneo-500)
const DUSK = "385697"        // PANTONE 7685C — dusk blue (altoneo-400)
const GOLD = "F9B233"        // PANTONE 1235C — sunflower gold, CTA (altoneo-200)
const TANGERINE = "F07F40"   // PANTONE 158C — atomic tangerine (altoneo-300)
const ALICE = "EAF0F7"       // PANTONE 656C — alice blue (altoneo-50)
const JASMINE = "FDE38D"     // PANTONE 1205C — jasmine (altoneo-100)
const SUCCESS = "16A34A"
const DANGER = "DC2626"
const SLATE = "64748B"
const WHITE = "FFFFFF"
const INK = "1F2733"
const RULE = "C9D6E4"

// Segoe UI plutôt qu'Inter : Inter est la première police de la pile du design
// system, mais elle n'est pas installée d'office sur un poste Windows. Segoe UI
// est la suivante dans cette même pile — le document rend donc à l'identique
// chez tout le monde, sans substitution sauvage.
const FONT = "Segoe UI"

const TW = 9600 // largeur utile des tableaux (DXA)

// ── Blocs de texte ────────────────────────────────────────────────────
const p = (text, o = {}) =>
  new Paragraph({
    spacing: { before: o.before ?? 0, after: o.after ?? 120, line: 276 },
    alignment: o.align,
    indent: o.indent,
    children: [new TextRun({ text, bold: o.bold, italics: o.italics, color: o.color ?? INK, size: o.size ?? 21 })],
  })

/** Paragraphe à runs multiples : [["texte", {bold:true}], …]. */
const rich = (parts, o = {}) =>
  new Paragraph({
    spacing: { before: o.before ?? 0, after: o.after ?? 120, line: 276 },
    indent: o.indent,
    alignment: o.align,
    children: parts.map(([t, ro = {}]) =>
      new TextRun({ text: t, bold: ro.bold, italics: ro.italics, color: ro.color ?? INK, size: ro.size ?? 21 })),
  })

const h1 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] })
const h2 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] })
const h3 = (text) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(text)] })

const bullet = (text, o = {}) =>
  new Paragraph({
    numbering: { reference: "puces", level: 0 },
    spacing: { after: 60, line: 276 },
    children: [new TextRun({ text, size: 21, color: INK, bold: o.bold })],
  })

/** Puce à runs multiples, pour mettre un terme en gras en tête de ligne. */
const bulletRich = (parts) =>
  new Paragraph({
    numbering: { reference: "puces", level: 0 },
    spacing: { after: 60, line: 276 },
    children: parts.map(([t, ro = {}]) =>
      new TextRun({ text: t, bold: ro.bold, italics: ro.italics, color: ro.color ?? INK, size: ro.size ?? 21 })),
  })

let stepInstance = 0
const stepsStart = () => { stepInstance += 1; return stepInstance }
const step = (text, instance) =>
  new Paragraph({
    numbering: { reference: "etapes", level: 0, instance },
    spacing: { after: 60, line: 276 },
    children: [new TextRun({ text, size: 21, color: INK })],
  })

const cell = (content, o = {}) =>
  new TableCell({
    width: { size: o.w, type: WidthType.DXA },
    shading: o.fill ? { type: ShadingType.CLEAR, fill: o.fill, color: "auto" } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    verticalAlign: o.valign ?? VerticalAlign.TOP,
    columnSpan: o.span,
    children: (Array.isArray(content) ? content : [content]).map((t) =>
      typeof t === "string"
        ? new Paragraph({
            spacing: { after: 0, line: 260 },
            alignment: o.align,
            children: [new TextRun({ text: t, bold: o.bold, italics: o.italics, size: o.size ?? 19, color: o.color ?? INK })],
          })
        : t),
  })

/** Tableau à en-tête navy et lignes zébrées. */
function tbl(cols, rows) {
  const widths = cols.map((c) => c.w)
  const head = new TableRow({
    tableHeader: true,
    children: cols.map((c) => cell(c.label, { w: c.w, fill: NAVY, bold: true, color: WHITE, size: 19, align: c.align })),
  })
  const body = rows.map((r, i) =>
    new TableRow({
      children: r.map((v, j) => cell(v, {
        w: widths[j],
        fill: i % 2 ? ALICE : WHITE,
        bold: j === 0 && cols[j].strongFirst !== false,
        align: cols[j].align,
      })),
    }))
  return new Table({
    columnWidths: widths,
    width: { size: TW, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 2, color: RULE },
      bottom: { style: BorderStyle.SINGLE, size: 2, color: RULE },
      left: { style: BorderStyle.NONE, size: 0, color: "auto" },
      right: { style: BorderStyle.NONE, size: 0, color: "auto" },
      insideHorizontal: { style: BorderStyle.SINGLE, size: 2, color: RULE },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
    },
    rows: [head, ...body],
  })
}

/** Encadré « à retenir » : filet de couleur à gauche, fond bleu très clair. */
function callout(title, lines, accent = GOLD) {
  const kids = [
    new Paragraph({
      spacing: { after: 60 },
      children: [new TextRun({ text: title.toUpperCase(), bold: true, size: 17, color: NAVY, characterSpacing: 20 })],
    }),
    ...lines.map((t) => (typeof t === "string"
      ? new Paragraph({
          spacing: { after: 0, line: 264 },
          children: [new TextRun({ text: t, size: 20, color: "26313F" })],
        })
      : t)),
  ]
  return new Table({
    columnWidths: [TW],
    width: { size: TW, type: WidthType.DXA },
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: "auto" },
      bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
      left: { style: BorderStyle.SINGLE, size: 18, color: accent },
      right: { style: BorderStyle.NONE, size: 0, color: "auto" },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
    },
    rows: [new TableRow({
      cantSplit: true,
      children: [new TableCell({
        width: { size: TW, type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, fill: ALICE, color: "auto" },
        margins: { top: 140, bottom: 140, left: 200, right: 160 },
        children: kids,
      })],
    })],
  })
}

/** Bandeau « Qui / Où » en tête d'une procédure. */
function contexte(qui, ou) {
  return tbl(
    [{ label: "Qui", w: 2600 }, { label: "Où, dans l’application", w: 7000, strongFirst: false }],
    [[qui, ou]],
  )
}

const spacer = (h = 160) => new Paragraph({ spacing: { after: h }, children: [] })
const pagebreak = () => new Paragraph({ children: [new PageBreak()] })

// ══════════════════════════════════════════════════════════════════════
//  SCHÉMAS
//
//  Ils sont dessinés en tableaux Word plutôt qu'importés en image : un
//  schéma vectoriel collé resterait figé et illisible à l'impression noir
//  et blanc, alors qu'ici le texte reste sélectionnable, cherchable, et
//  suit la police du document.
// ══════════════════════════════════════════════════════════════════════

const NOBORDER = {
  top: { style: BorderStyle.NONE, size: 0, color: "auto" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
  left: { style: BorderStyle.NONE, size: 0, color: "auto" },
  right: { style: BorderStyle.NONE, size: 0, color: "auto" },
  insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "auto" },
  insideVertical: { style: BorderStyle.NONE, size: 0, color: "auto" },
}

/** Une boîte de schéma : titre + légende, sur fond plein. */
function boite(titre, legende, o = {}) {
  const kids = [new Paragraph({
    spacing: { after: legende ? 40 : 0, line: 240 },
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: titre, bold: true, size: o.size ?? 18, color: o.color ?? WHITE })],
  })]
  if (legende) {
    kids.push(new Paragraph({
      spacing: { after: 0, line: 220 },
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: legende, size: 15, color: o.color2 ?? (o.color === INK ? SLATE : ALICE) })],
    }))
  }
  return new TableCell({
    width: { size: o.w, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, fill: o.fill ?? NAVY, color: "auto" },
    margins: { top: 130, bottom: 130, left: 90, right: 90 },
    verticalAlign: VerticalAlign.CENTER,
    columnSpan: o.span,
    children: kids,
  })
}

/** Cellule « flèche » entre deux boîtes. */
function fleche(w, signe = "→") {
  return new TableCell({
    width: { size: w, type: WidthType.DXA },
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
    verticalAlign: VerticalAlign.CENTER,
    children: [new Paragraph({
      spacing: { after: 0 },
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: signe, bold: true, size: 24, color: GOLD })],
    })],
  })
}

/**
 * Schéma « chaîne » : des boîtes reliées par des flèches, sur une ligne.
 * etapes = [{ titre, legende, fill }]
 */
function chaine(etapes, o = {}) {
  const wFleche = o.wFleche ?? 320
  const nF = etapes.length - 1
  const wBoite = Math.floor((TW - nF * wFleche) / etapes.length)
  const widths = []
  const children = []
  etapes.forEach((e, i) => {
    if (i > 0) { widths.push(wFleche); children.push(fleche(wFleche, o.signe)) }
    widths.push(wBoite)
    children.push(boite(e.titre, e.legende, { w: wBoite, fill: e.fill ?? NAVY, color: e.color, color2: e.color2 }))
  })
  return new Table({
    columnWidths: widths,
    width: { size: TW, type: WidthType.DXA },
    borders: NOBORDER,
    rows: [new TableRow({ cantSplit: true, children })],
  })
}

/**
 * Schéma « pile » : des couches empilées, séparées par une flèche vers le bas.
 * couches = [{ titre, legende, fill }]
 */
function pile(couches, o = {}) {
  const rows = []
  couches.forEach((c, i) => {
    if (i > 0) {
      rows.push(new TableRow({
        cantSplit: true,
        children: [new TableCell({
          width: { size: TW, type: WidthType.DXA },
          margins: { top: 20, bottom: 20, left: 0, right: 0 },
          children: [new Paragraph({
            spacing: { after: 0 },
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: o.signe ?? "▼", bold: true, size: 16, color: GOLD })],
          })],
        })],
      }))
    }
    rows.push(new TableRow({
      cantSplit: true,
      children: [boite(c.titre, c.legende, { w: TW, fill: c.fill ?? NAVY, color: c.color, color2: c.color2 })],
    }))
  })
  return new Table({ columnWidths: [TW], width: { size: TW, type: WidthType.DXA }, borders: NOBORDER, rows })
}

/**
 * Schéma « emboîtement » : chaque niveau contient le suivant, matérialisé par
 * un décalage croissant et un filet de couleur à gauche.
 * niveaux = [{ titre, legende, fill }]
 */
function emboitement(niveaux) {
  // Grille FIXE de 12 colonnes : sans elle, Word doit deviner un tableau de
  // lignes hétérogènes et aligne les décalages n'importe comment. Chaque
  // niveau consomme une colonne d'indentation et fusionne le reste.
  const NCOL = 12
  const col = Math.floor(TW / NCOL)
  const grille = Array.from({ length: NCOL }, () => col)
  const rows = niveaux.map((n, i) => {
    const decal = Math.min(i, NCOL - 5)
    const gauche = decal * col
    const children = []
    if (decal > 0) {
      children.push(new TableCell({
        width: { size: gauche, type: WidthType.DXA },
        columnSpan: decal,
        margins: { top: 0, bottom: 0, left: 0, right: 0 },
        children: [new Paragraph({ spacing: { after: 0 }, children: [] })],
      }))
    }
    children.push(new TableCell({
      width: { size: TW - gauche, type: WidthType.DXA },
      columnSpan: NCOL - decal,
      shading: { type: ShadingType.CLEAR, fill: n.fill ?? ALICE, color: "auto" },
      margins: { top: 110, bottom: 110, left: 180, right: 140 },
      borders: {
        top: { style: BorderStyle.NONE, size: 0, color: "auto" },
        bottom: { style: BorderStyle.NONE, size: 0, color: "auto" },
        left: { style: BorderStyle.SINGLE, size: 16, color: n.filet ?? GOLD },
        right: { style: BorderStyle.NONE, size: 0, color: "auto" },
      },
      children: [
        new Paragraph({
          spacing: { after: n.legende ? 30 : 0, line: 240 },
          children: [new TextRun({ text: n.titre, bold: true, size: 19, color: n.color ?? NAVY })],
        }),
        ...(n.legende ? [new Paragraph({
          spacing: { after: 0, line: 230 },
          children: [new TextRun({ text: n.legende, size: 17, color: n.color2 ?? "3B4757" })],
        })] : []),
      ],
    }))
    return new TableRow({ cantSplit: true, children })
  })
  return new Table({ columnWidths: grille, width: { size: TW, type: WidthType.DXA }, borders: NOBORDER, rows })
}

/** Petite légende de couleurs, sous un schéma. */
function legende(items) {
  const w = Math.floor(TW / items.length)
  return new Table({
    columnWidths: items.map(() => w),
    width: { size: TW, type: WidthType.DXA },
    borders: NOBORDER,
    rows: [new TableRow({
      children: items.map((it) => new TableCell({
        width: { size: w, type: WidthType.DXA },
        margins: { top: 60, bottom: 60, left: 0, right: 60 },
        children: [new Paragraph({
          spacing: { after: 0 },
          children: [
            new TextRun({ text: "■ ", size: 20, color: it.fill }),
            new TextRun({ text: it.label, size: 16, color: SLATE }),
          ],
        })],
      })),
    })],
  })
}

/** Titre de figure, posé au-dessus d'un schéma. */
const figure = (n, titre) =>
  new Paragraph({
    spacing: { before: 160, after: 100 },
    children: [
      new TextRun({ text: `FIGURE ${n} · `, bold: true, size: 16, color: GOLD, characterSpacing: 20 }),
      new TextRun({ text: titre.toUpperCase(), bold: true, size: 16, color: NAVY, characterSpacing: 20 }),
    ],
  })

module.exports = {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle,
  PageBreak, TableOfContents, Header, Footer, PageNumber, LevelFormat, VerticalAlign,
  NAVY, NAVY_DARK, NAVY_MID, AZURE, DUSK, GOLD, TANGERINE, ALICE, JASMINE,
  SUCCESS, DANGER, SLATE, WHITE, INK, RULE, FONT, TW,
  p, rich, h1, h2, h3, bullet, bulletRich, stepsStart, step, cell, tbl,
  callout, contexte, spacer, pagebreak,
  boite, fleche, chaine, pile, emboitement, legende, figure, NOBORDER,
}
