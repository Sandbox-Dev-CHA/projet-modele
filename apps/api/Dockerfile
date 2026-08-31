# Contexte de construction = RACINE du dépôt (monorepo npm workspaces).
#   docker build -f apps/api/Dockerfile -t ghcr.io/its-53/projet-modele-api .
FROM node:20-alpine AS build
WORKDIR /app

# Manifestes d'abord : toutes les workspaces sont requises pour résoudre le
# verrou de dépendances, et cette couche se met en cache tant qu'elles ne
# bougent pas.
COPY package.json package-lock.json* tsconfig.base.json ./
COPY packages/shared/package.json ./packages/shared/package.json
COPY apps/api/package.json ./apps/api/package.json
COPY apps/web/package.json ./apps/web/package.json
RUN npm ci

COPY packages/shared ./packages/shared
COPY apps/api ./apps/api
RUN npm run build --workspace @its/shared \
  && npm run build --workspace @its/api

FROM node:20-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/packages/shared/package.json ./packages/shared/package.json
COPY --from=build /app/packages/shared/dist ./packages/shared/dist
COPY --from=build /app/apps/api/package.json ./apps/api/package.json
COPY --from=build /app/apps/api/dist ./apps/api/dist

EXPOSE 3000
USER node
# Sonde LÉGÈRE : wget (busybox, déjà présent) plutôt qu'un process node, qui
# coûte plusieurs secondes sur une VM chargée et fait passer le conteneur
# « unhealthy » alors que l'API répond en moins d'une seconde.
HEALTHCHECK --interval=30s --timeout=5s --start-period=30s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT:-3000}/api/health" || exit 1
CMD ["node", "apps/api/dist/index.js"]
