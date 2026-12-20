# Agent instructions

Build the requested feature in the existing React, TypeScript, Vite and Tailwind application.

- Install dependencies with `npm ci`. Run locally with `npm run dev`.
- Put reusable UI in `src/components/ui`, feature code in `src`, and shared integrations in `src/lib`.
- Use the existing shadcn-style components and accessible HTML controls.
- Put schema changes in versioned SQL files under `supabase/migrations`. Enable row-level security and add appropriate policies for user data.
- Use `.env.local` for local configuration. Never commit credentials or put service-role keys in variables prefixed with `VITE_`.
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before finishing. Add or update tests for changed behavior. Run `npm run test:e2e` when browser testing is available.
- Work on a feature branch and open a pull request into main. Do not push directly to main.
- Obtain explicit authorization before production deployments or applying migrations to a hosted database.
