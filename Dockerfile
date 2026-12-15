# Build stage
FROM node:22-bookworm-slim AS builder

WORKDIR /app

RUN corepack enable \
    && corepack prepare pnpm@10.34.10 --activate

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

# Runtime stage
FROM nginx:stable-alpine-slim AS runtime

COPY --from=builder /app/dist /usr/share/nginx/html/engineering

EXPOSE 80
