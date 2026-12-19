# Inventory Management System

A beginner-friendly, company-style inventory management starter monorepo.

## Stack
- Frontend: Next.js + TypeScript
- Backend: NestJS + TypeScript
- Database: PostgreSQL + Prisma
- Version control: Git

## Repository layout
- `frontend/` — web dashboard
- `backend/` — REST API
- `docs/` — architecture, database, API and Git workflow
- `scripts/` — Windows setup helpers

## Requirements
Node.js LTS, npm, Git and PostgreSQL.

## Quick start
1. Read `docs/SETUP-WINDOWS.md`.
2. Copy `backend/.env.example` to `backend/.env` and update the PostgreSQL password/database.
3. Install dependencies in `frontend` and `backend`.
4. Run Prisma migration, then start backend and frontend in separate terminals.

This is a starter foundation, not a finished production system. Authentication, authorization, audit logging, automated tests and deployment hardening are listed in `docs/ROADMAP.md`.
