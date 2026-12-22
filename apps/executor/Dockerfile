FROM node:26-bookworm-slim

WORKDIR /app

# git is needed to clone the repos, slim image ships without it
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates && rm -rf /var/lib/apt/lists/*

RUN npm i -g pnpm@12.14.0

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.base.json ./

COPY apps/executor/package.json ./apps/executor/package.json

RUN pnpm install --filter executor... --frozen-lockfile

COPY apps/executor ./apps/executor

WORKDIR /app/apps/executor

RUN pnpm run build

ENV APP_ENV=production

USER node

CMD ["node","dist/index.js"]