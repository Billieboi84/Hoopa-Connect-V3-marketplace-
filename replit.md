# HoopaConnect

## Overview

HoopaConnect is a local community marketplace web application designed for buying, selling, and connecting with neighbors in the Valley community. It features a cyberpunk/neon dark theme aesthetic and provides a platform for listing products, messaging between buyers and sellers, and community engagement.

The application follows a full-stack TypeScript architecture with a React frontend and Express backend, using PostgreSQL for data persistence and Google Cloud Storage for file uploads.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom cyberpunk theme (Orbitron and Rajdhani fonts)
- **Forms**: React Hook Form with Zod validation
- **File Uploads**: Uppy with AWS S3/GCS presigned URL flow

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Design**: REST endpoints defined in `shared/routes.ts` with Zod schemas
- **Authentication**: Replit Auth (OpenID Connect) with Passport.js
- **Session Management**: PostgreSQL-backed sessions via connect-pg-simple

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` for shared types, `shared/models/auth.ts` for auth tables
- **Migrations**: Drizzle Kit with `db:push` command
- **Object Storage**: Google Cloud Storage via Replit's sidecar service

### Key Design Patterns
- **Shared Types**: Schema definitions in `/shared` are used by both frontend and backend
- **API Contract**: Routes are defined with input/output Zod schemas for type safety
- **Storage Abstraction**: `IStorage` interface in `server/storage.ts` abstracts database operations
- **Replit Integrations**: Auth and object storage are modularized in `server/replit_integrations/`

### Build System
- **Development**: Vite for frontend HMR, tsx for backend
- **Production**: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Authentication
- **Replit Auth**: OpenID Connect provider at `https://replit.com/oidc`
- **Required Env Vars**: `SESSION_SECRET`, `REPL_ID`, `ISSUER_URL`

### File Storage
- **Google Cloud Storage**: Object storage via Replit sidecar at `http://127.0.0.1:1106`
- **Presigned URLs**: Two-step upload flow (request URL, then PUT to storage)

### UI Dependencies
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, forms)
- **Lucide React**: Icon library
- **date-fns**: Date formatting utilities
- **Uppy**: File upload management with dashboard UI

### Development Tools
- **Vite**: Frontend build and dev server
- **esbuild**: Server bundling for production
- **Drizzle Kit**: Database schema management