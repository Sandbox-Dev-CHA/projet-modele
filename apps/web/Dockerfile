# Contexte de construction = RACINE du dépôt (monorepo npm workspaces).
#   docker build -f apps/web/Dockerfile -t ghcr.io/its-53/projet-modele-web .
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* tsconfig.base.json ./
COPY packages/shared/package.json ./packages/shared/package.json
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
RUN npm ci

COPY packages/shared ./packages/shared
COPY apps/web ./apps/web
RUN npm run build --workspace @its/shared \
  && npm run build --workspace @its/web

FROM nginx:1.27-alpine AS runtime
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
# Régénère /config.js au démarrage : c'est ce qui permet de promouvoir la MÊME
# image de recette vers la production (build-once / promote).
COPY apps/web/docker/40-config.sh /docker-entrypoint.d/40-config.sh
RUN chmod +x /docker-entrypoint.d/40-config.sh
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 80
