# Mubashir Ali Haasan — Portfolio Website

## Overview

This is a professional software engineer portfolio website for Mubashir Ali Haasan. It's designed as a single-page application with a modern, clean aesthetic inspired by software company websites and developer documentation. The site includes sections for hero, about, skills, experience, work/projects, engineering philosophy, development process, testimonials, and a contact form. The contact form submits messages to a backend API that stores them in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight router) for page-level routing; react-scroll for smooth in-page section navigation
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support). shadcn/ui component library (new-york style) provides the UI primitives
- **Animations**: Framer Motion for scroll-triggered animations and micro-interactions (scroll progress bar, section reveals)
- **State Management**: React Query (@tanstack/react-query) for server state; local React state for UI concerns
- **Theme System**: Custom `useTheme` hook that toggles `dark` class on the document root and persists to localStorage
- **Font Stack**: Inter (body), Space Grotesk (display/headings), JetBrains Mono (monospace), loaded via Google Fonts
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend Architecture
- **Runtime**: Node.js with Express, written in TypeScript and executed via tsx
- **API Design**: Simple REST API. Routes are defined in `server/routes.ts` with shared type-safe schemas from `shared/routes.ts`
- **Single Endpoint**: `POST /api/contact` — validates input with Zod, stores message in PostgreSQL, and logs a mock email
- **Development Server**: Vite dev server is integrated as Express middleware (via `server/vite.ts`) for HMR during development
- **Production Build**: Client is built with Vite, server is bundled with esbuild into `dist/index.cjs`. Static files served from `dist/public/`

### Data Layer
- **Database**: PostgreSQL (required via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `drizzle-zod` for automatic Zod schema generation from table definitions
- **Schema Location**: `shared/schema.ts` — single `messages` table with id, name, email, message, and createdAt
- **Migrations**: Managed via `drizzle-kit push` (schema push approach, not migration files). Config in `drizzle.config.ts`
- **Connection**: `pg.Pool` in `server/db.ts`

### Shared Code (`shared/` directory)
- `schema.ts` — Drizzle table definitions and Zod insert schemas. This is the single source of truth for data types
- `routes.ts` — API route definitions including paths, methods, input schemas, and response types. Used by both frontend and backend for type safety

### Build & Scripts
- `npm run dev` — Starts development server with Vite HMR
- `npm run build` — Builds client (Vite) and server (esbuild) into `dist/`
- `npm run start` — Runs production build
- `npm run db:push` — Pushes Drizzle schema to the database
- `npm run check` — TypeScript type checking

### Key Design Decisions

1. **Monorepo-style structure** — Client, server, and shared code coexist in one repo. The `shared/` directory enables end-to-end type safety between frontend and backend without code duplication.

2. **Drizzle + Zod for validation** — Using `drizzle-zod` to derive Zod schemas from database tables ensures the validation rules stay in sync with the database schema automatically.

3. **Single-page portfolio with server-backed contact form** — Most of the site is static content rendered client-side. Only the contact form needs server interaction, keeping the architecture simple.

4. **shadcn/ui components** — UI components are copied into the project (not imported from a package), allowing full customization. Located in `client/src/components/ui/`.

## External Dependencies

### Database
- **PostgreSQL** — Required. Connection string provided via `DATABASE_URL` environment variable. Used with `pg` driver and Drizzle ORM.

### Key NPM Packages
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, wouter, react-scroll, @tanstack/react-query, react-hook-form, zod, lucide-react
- **Backend**: Express, drizzle-orm, drizzle-zod, pg, connect-pg-simple, nodemailer (listed but email sending is currently mocked)
- **UI Library**: Full shadcn/ui component set (Radix UI primitives, class-variance-authority, tailwind-merge, clsx)
- **Build Tools**: Vite, esbuild, tsx, drizzle-kit, TypeScript

### Replit-specific
- `@replit/vite-plugin-runtime-error-modal` — Shows runtime errors in development
- `@replit/vite-plugin-cartographer` and `@replit/vite-plugin-dev-banner` — Development utilities (only loaded in non-production Replit environment)

### External Services
- **Google Fonts** — Inter, Space Grotesk, JetBrains Mono, DM Sans, Fira Code, Geist Mono loaded via CDN
- **Email** — Nodemailer is a dependency but email sending is currently mocked (console.log). To enable real emails, configure an SMTP provider or email service.