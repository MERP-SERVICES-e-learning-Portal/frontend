.PHONY: help install dev build preview typecheck check docker-dev docker-dev-build docker-restart docker-logs docker-prod docker-build docker-down clean

IMAGE_NAME ?= ghcr.io/merp-services-e-learning-portal/frontend
IMAGE_TAG  ?= latest

help: ## Show available targets
	@grep -E '^[a-zA-Z0-9_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'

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

check: typecheck build ## Run all quality checks (typecheck, build)

docker-dev: ## Start containerized dev environment with live HMR
	docker compose --profile dev up

docker-dev-build: ## Rebuild dev container (use after package.json changes)
	docker compose --profile dev up --build --force-recreate

docker-restart: ## Restart dev container (picks up config changes)
	docker compose --profile dev restart dev

docker-logs: ## Tail dev container logs
	docker compose --profile dev logs -f dev

docker-build: ## Build production non-root Docker image
	docker build -t $(IMAGE_NAME):$(IMAGE_TAG) .

docker-prod: ## Start production container locally on :8080
	docker compose --profile prod up --build -d

docker-down: ## Stop all compose containers
	docker compose --profile dev --profile prod down

clean: ## Remove build artifacts and caches
	rm -rf dist tsconfig.tsbuildinfo .vite
