# MERP Academy — Web Portal (`merp-academy-web`)

Production frontend for **MERP Design & Engineering Academy**, built with React 18, Vite 5, TypeScript, Tailwind CSS, TanStack React Query, and React Router 6. Designed to integrate directly with `backend/services/core-api` and share design tokens and engineering conventions with `adminPortal`.

## Tech Stack

- **Framework**: React 18 + Vite 5 (`@vitejs/plugin-react`)
- **Language**: TypeScript 5.6 (`strict`, `noUnusedLocals`, `noUnusedParameters`)
- **Styling**: Tailwind CSS 3.4 + semantic CSS variables (`src/styles/tokens.css`, light & dark themes)
- **Data & Routing**: TanStack React Query v5 + React Router v6
- **Icons**: Lucide React
- **Container & CI/CD**: Multi-stage non-root Nginx container (`Dockerfile`), Docker Compose (`compose.yaml`), GitHub Actions (`ci.yml`, `codeql.yml`)

## Project Structure

```text
├── .github/
│   ├── workflows/
│   │   ├── ci.yml          # Typecheck, build, npm audit, Docker smoke test & Trivy scan
│   │   └── codeql.yml      # CodeQL static security analysis
│   ├── dependabot.yml
│   └── PULL_REQUEST_TEMPLATE.md
├── public/                 # Brand marks, favicons, and course thumbnails
├── src/
│   ├── app/                # App root, providers, and router configuration
│   ├── components/
│   │   ├── shared/         # Motion primitives, PromoBanner, RequireAuth, SupportChatWidget
│   │   └── ui/             # Design system primitives (Button, Display, Feedback, Inputs, Navigation)
│   ├── data/               # Fallback catalog data and promotional campaign config
│   ├── features/
│   │   ├── auth/           # Login and registration pages
│   │   ├── public/         # Home, Catalogue, Course Detail, MERP 500, Certificate Verify, Info pages
│   │   └── student/        # Learner Portal (Dashboard, Courses, Player, Assessments, Orders, Profile)
│   ├── layouts/            # PublicLayout, AuthLayout, StudentLayout
│   ├── lib/                # HTTP/JWT refresh client, typed core-api client, formatters, a11y
│   ├── store/              # AuthContext and ThemeProvider
│   └── styles/             # Design tokens and global utilities
├── Dockerfile              # Production non-root Nginx build (port 8080)
├── Dockerfile.dev          # Development container
├── compose.yaml            # Dev (:5173) & hardened prod (:8080) profiles
├── Makefile                # Common dev, build, check, and docker commands
└── nginx.conf              # SPA routing, security headers, /healthz & /readyz probes
```

## Getting Started

### Prerequisites
- Node.js 22+ and npm
- Running `core-api` backend on `http://localhost:14000` (optional; public catalog falls back gracefully)

### Environment Setup
Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Variables:
- `VITE_API_BASE_URL` — Backend API base URL (default: `http://localhost:14000/api/v1`)
- `VITE_CRISP_WEBSITE_ID` — Optional Crisp live-chat widget ID
- `VITE_SUPPORT_EMAIL` — Admissions support contact email

### Local Development

```bash
make install   # npm ci
make dev       # starts Vite dev server on http://localhost:5173 (proxies /api -> :14000)
```

### Quality Checks & Build

```bash
make typecheck # tsc -b --noEmit
make build     # tsc -b && vite build
make check     # runs typecheck + build
```

### Docker

```bash
make docker-dev   # containerized Vite dev server on :5173
make docker-prod  # production Nginx container on :8080 (/healthz, /readyz)
make docker-down  # stop all compose containers
```
