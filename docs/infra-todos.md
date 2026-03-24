## Infra TODOs – Himalayan Motors

### Project & Environment

- [x] Add `.env.example` documenting all required environment variables (Clerk, Supabase, payments, AI, app URL).
- [x] Ensure `.env.local` and other secret files are gitignored.
- [x] Configure Next.js `next.config.ts` for app router, PWA, and any experimental flags needed.

### Tooling & Quality

- [x] Configure ESLint and TypeScript strict mode for the project.
- [x] Add basic `npm` scripts for dev, build, lint, and type-check.
- [ ] Set up recommended VS Code / Cursor settings in `.vscode/settings.json` (optional).

### shadcn/ui & Design System

- [x] Initialize shadcn/ui with Radix base and import core components (button, input, table, dialog, sheet).
- [x] Configure global theme tokens for light/dark mode.

### Deployment & PWA

- [x] Set up PWA config and manifest (name, icons, theme colors).
- [ ] Configure production deployment target (e.g. Vercel) with env vars.
- [x] Add basic health-check or status route.