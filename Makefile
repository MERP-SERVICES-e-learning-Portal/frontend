.DEFAULT_GOAL := help
.PHONY: help install dev dev-up dev-down prod-up prod-down build preview typecheck check audit \
        docker-dev docker--dev docker-dev-build docker-dev-watch docker-restart \
        docker-logs docker-prod docker-prod-logs docker-build docker-ps \
        docker-down docker-clean docker-nuke clean

IMAGE_NAME ?= ghcr.io/merp-services-e-learning-portal/frontend
IMAGE_TAG  ?= latest
COMPOSE    := docker compose

help: ## Show available targets
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-18s\033[0m %s\n", $$1, $$2}'

install: ## Install exact dependencies from lockfile
	npm ci

dev: ## Start local Vite dev server
	npm run dev

build: ## Build production bundle
	npm run build

preview: ## Preview production bundle locally
	npm run preview

typecheck: ## Run TypeScript type checking
	npm run typecheck

audit: ## Run production dependency security audit
	npm audit --omit=dev --audit-level=high

check: typecheck build ## Run all quality checks (typecheck, build)

docker-dev: ## Start containerized dev environment with live HMR
	$(COMPOSE) --profile dev up --remove-orphans

dev-up: docker-dev ## Alias for docker-dev

dev-down: docker-down ## Alias for docker-down

prod-up: docker-prod ## Alias for docker-prod

prod-down: docker-down ## Alias for docker-down

docker--dev: docker-dev

docker-dev-build: ## Rebuild dev container (use after package.json changes)
	$(COMPOSE) --profile dev up --build --force-recreate --remove-orphans

docker-dev-watch: ## Start dev container with Compose Watch auto-rebuild
	$(COMPOSE) --profile dev up --watch --remove-orphans

docker-restart: ## Restart dev container (picks up config changes)
	$(COMPOSE) --profile dev restart dev

docker-logs: ## Tail dev container logs
	$(COMPOSE) --profile dev logs -f dev

docker-ps: ## Show compose container status
	$(COMPOSE) --profile dev --profile prod ps -a

docker-build: ## Build production non-root Docker image
	docker build -t $(IMAGE_NAME):$(IMAGE_TAG) .

docker-prod: ## Start hardened production container locally on :8080
	$(COMPOSE) --profile prod up --build -d --remove-orphans

docker-prod-logs: ## Tail production container logs
	$(COMPOSE) --profile prod logs -f prod

docker-down: ## Stop compose containers and remove orphans
	$(COMPOSE) --profile dev --profile prod down --remove-orphans

docker-clean: ## Remove all project containers, orphans, volumes, networks, and dangling images
	@if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then \
		$(COMPOSE) --profile dev --profile prod down --remove-orphans --volumes; \
		docker network prune -f; \
		docker image prune -f; \
	else \
		echo "Docker daemon not running; skipped container cleanup."; \
	fi

clean: docker-clean ## Remove build artifacts, caches, containers, orphans, volumes, and unused networks
	rm -rf dist tsconfig.tsbuildinfo .vite

docker-nuke: clean ## Deep reset including Docker build cache and local node_modules
	@if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then \
		docker builder prune -f; \
	fi
	rm -rf node_modules
