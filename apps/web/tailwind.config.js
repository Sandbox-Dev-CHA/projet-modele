import { createRequire } from 'node:module';
import path from 'node:path';
import altoneoPreset from 'altoneo-charting/tailwind-preset';

// Résout l'emplacement réel du paquet (hoisté à la racine du monorepo) pour que
// Tailwind scanne les classes de la librairie. Sans cela, les composants Alt*
// rendent SANS STYLES — le bug d'intégration numéro un.
const require = createRequire(import.meta.url);
const altoneoSrc = path.dirname(require.resolve('altoneo-charting'));

/** @type {import('tailwindcss').Config} */
export default {
  presets: [altoneoPreset],
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts}', `${altoneoSrc}/**/*.{vue,js}`],
};
