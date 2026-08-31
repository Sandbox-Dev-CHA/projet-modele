#!/usr/bin/env node
/**
 * Renomme le projet dans tout le dépôt, après duplication du modèle.
 *
 * Le nom du modèle apparaît à une quinzaine d'endroits : nom de paquet, schéma
 * SQL, noms d'images, chemin sur la VM, chemin de recherche Postgres, nom du
 * service dans la sonde de santé. Les oublier ne casse rien tout de suite —
 * ça se voit le jour du premier déploiement, quand deux applications se
 * disputent le même schéma.
 *
 *   node outils/initialiser.mjs mon-projet
 *
 * Le nom attendu est en minuscules, avec des traits d'union. Le schéma SQL en
 * est déduit (traits d'union remplacés par des soulignés), Postgres n'acceptant
 * pas de trait d'union dans un identifiant non protégé.
 */
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ANCIEN_KEBAB = 'projet-modele';
const ANCIEN_SNAKE = 'projet_modele';

const IGNORE = new Set(['node_modules', '.git', 'dist', 'modeles', '.claude']);
const EXTENSIONS = new Set(['.ts', '.js', '.mjs', '.vue', '.json', '.yml', '.yaml', '.sql', '.md', '.example', '.html']);
/** Fichiers sans extension qu'il faut tout de même traiter. */
const NOMS = new Set(['Dockerfile', '.env.example']);

const nouveauKebab = process.argv[2];

if (!nouveauKebab || !/^[a-z][a-z0-9-]*$/.test(nouveauKebab)) {
  console.error('Usage : node outils/initialiser.mjs <nom-du-projet>');
  console.error('        (minuscules, chiffres et traits d\'union)');
  process.exit(1);
}

const nouveauSnake = nouveauKebab.replace(/-/g, '_');

async function* fichiers(racine) {
  for (const entree of await readdir(racine, { withFileTypes: true })) {
    if (IGNORE.has(entree.name)) continue;
    const chemin = path.join(racine, entree.name);
    if (entree.isDirectory()) {
      yield* fichiers(chemin);
    } else {
      const ext = path.extname(entree.name);
      if (EXTENSIONS.has(ext) || NOMS.has(entree.name)) yield chemin;
    }
  }
}

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * La version du modèle dont ce projet est issu.
 *
 * Elle reste dans le dépôt dérivé : sans elle, reporter une amélioration du
 * socle un an plus tard se fait à l'aveugle — ou ne se fait pas.
 * Cf. docs/EVOLUTION-DU-MODELE.md.
 */
let versionModele = 'inconnue';
try {
  versionModele = (await readFile(path.join(racine, '.modele-version'), 'utf8')).trim();
} catch {
  // Un modèle plus ancien que le versionnage : ce n'est pas une erreur.
}

let touches = 0;

for await (const chemin of fichiers(racine)) {
  const avant = await readFile(chemin, 'utf8');
  const apres = avant.split(ANCIEN_KEBAB).join(nouveauKebab).split(ANCIEN_SNAKE).join(nouveauSnake);
  if (apres !== avant) {
    await writeFile(chemin, apres);
    touches += 1;
    console.log(`  ${path.relative(racine, chemin)}`);
  }
}

console.log(`\n${touches} fichier(s) renommé(s) : ${ANCIEN_KEBAB} → ${nouveauKebab}`);
console.log(`Schéma SQL : ${ANCIEN_SNAKE} → ${nouveauSnake}`);
console.log(`Issu du modèle version ${versionModele} (conservé dans .modele-version).`);
console.log(`
Il reste, à la main :
  - le titre dans apps/web/index.html et l'en-tête de apps/web/src/App.vue ;
  - les emplacements « … » de CLAUDE.md, README.md et docs/ ;
  - les ports déployés, à faire allouer dans ITS-53/Azure-Infra ;
  - la suppression de ce README de modèle, remplacé par celui du projet.

Puis le cadrage, AVANT la première ligne de code :
  - lire cadrage/README.md et choisir le parcours (allégé ou complet) ;
  - remplir cadrage/cahier-des-charges.md ;
  - dérouler /cadrer-projet <cdc> pour la suite de la chaîne.`);
