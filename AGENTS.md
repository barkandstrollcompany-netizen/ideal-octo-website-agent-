# Agent Guidelines

## Repository Structure
- **Backend code** lives in `/backend/` — Express + TypeScript + Prisma
- **Frontend code** lives in `/frontend/` — Next.js 15 + Tailwind + shadcn/ui

## Branching
- `main` — stable, no direct commits
- Feature branches: `feature/descriptive-name`

## Naming Conventions
- **Backend:** camelCase for variables/functions, PascalCase for types/interfaces
- **Frontend:** kebab-case for files, PascalCase for components
- **API routes:** `/api/v1/resource-name`

## API Style
- RESTful JSON API
- Zod validation for all inputs
- Prisma for database access
- Error responses follow `{ error: string, details?: any }`