# syntax=docker/dockerfile:1.7
# Multi-stage, non-root production Dockerfile for MERP Academy Web Portal

FROM node:22-alpine AS builder
WORKDIR /app

ARG VITE_API_BASE_URL=/api/v1
ARG VITE_CRISP_WEBSITE_ID=""

ENV VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_CRISP_WEBSITE_ID=${VITE_CRISP_WEBSITE_ID} \
    NODE_OPTIONS="--max-old-space-size=2048"

COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

COPY . .
RUN npm run typecheck && npm run build

FROM nginxinc/nginx-unprivileged:alpine-slim AS runner

LABEL org.opencontainers.image.title="MERP Academy Web Portal" \
      org.opencontainers.image.description="Production SPA bundle served by hardened unprivileged Nginx" \
      org.opencontainers.image.vendor="MERP Design Academy Ltd."

USER 0
RUN apk update && apk upgrade --no-cache && rm -rf /var/cache/apk/*

COPY --chown=101:101 nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder --chown=101:101 /app/dist /usr/share/nginx/html

USER 101
EXPOSE 8080
STOPSIGNAL SIGQUIT

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1

CMD ["nginx", "-g", "daemon off;"]
