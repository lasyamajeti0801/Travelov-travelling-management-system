# ==============================================================================
# TRAVELOV MULTI-STAGE PRODUCTION DOCKERFILE
# Zero external APIs • Local GIS Vector Engine • Heuristic AI Planner
# ==============================================================================

FROM node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat python3 make g++

# ------------------------------------------------------------------------------
# Dependencies Stage
# ------------------------------------------------------------------------------
FROM base AS dependencies
COPY package.json package-lock.json* ./
COPY packages/types/package.json ./packages/types/
COPY packages/configuration/package.json ./packages/configuration/
COPY packages/utilities/package.json ./packages/utilities/
COPY packages/validation/package.json ./packages/validation/
COPY packages/algorithms/package.json ./packages/algorithms/
COPY packages/database/package.json ./packages/database/
COPY packages/ui/package.json ./packages/ui/
COPY backend/package.json ./backend/
COPY apps/web/package.json ./apps/web/
COPY apps/admin/package.json ./apps/admin/
COPY apps/partner/package.json ./apps/partner/

RUN npm install --frozen-lockfile || npm install

# ------------------------------------------------------------------------------
# Builder Stage
# ------------------------------------------------------------------------------
FROM dependencies AS builder
COPY . .
ENV NODE_ENV=production
RUN npx tsc --noEmit
RUN npm test

# ------------------------------------------------------------------------------
# Backend Production Runner
# ------------------------------------------------------------------------------
FROM node:20-alpine AS backend-runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000
RUN apk add --no-cache curl

COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/backend ./backend
COPY --from=builder /app/data ./data
COPY --from=builder /app/package.json ./package.json

EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:4000/api/health || exit 1

CMD ["npx", "ts-node", "backend/src/main.ts"]
