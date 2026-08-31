#!/bin/sh
# Régénère /config.js depuis l'environnement, au démarrage du conteneur.
# C'est ce qui permet de promouvoir la même image d'un environnement à l'autre.
set -e

cat > /usr/share/nginx/html/config.js <<CONFIG
window.__APP_CONFIG__ = {
  API_BASE_URL: "${API_BASE_URL:-/api}",
  ENVIRONNEMENT: "${ENVIRONNEMENT:-}"
};
CONFIG

echo "config.js généré (API_BASE_URL=${API_BASE_URL:-/api}, ENVIRONNEMENT=${ENVIRONNEMENT:-<vide>})"
