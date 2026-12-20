# App Starter

An agent-ready React and TypeScript application with Vite, Tailwind, shadcn-style UI components, Supabase, Vercel configuration and GitHub Actions.

## Start locally

Use Node 24 and npm. Run `npm ci` followed by `npm run dev`. Open http://localhost:5173.

For a containerized workspace, open this repository in a Dev Containers compatible editor. The initial configuration uses the standard Node image. The GitHub bootstrap script switches it to the published custom development image.

## Supabase

Install and start a Docker-compatible runtime for local Supabase. Run `npm run db:start` and use `npx supabase status` to find the local API URL and publishable or anon key. Copy `.env.example` to `.env.local` and fill in those values. Restart the dev server after changing environment variables.

Use `npx supabase migration new NAME` for schema changes. Run `npm run db:reset` to rebuild the local database from migrations and seed data. This deletes local data. Run `npm run db:types` to generate TypeScript types from the local schema. Stop the stack with `npm run db:stop`.

For a hosted project, configure its URL and public key in Vercel and link it using `npx supabase link --project-ref PROJECT_REF`. Review migrations before running `npx supabase db push`. Keep privileged keys server-side.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. For browser tests, run `npx playwright install chromium` then `npm run test:e2e`. CI runs all of these checks on pull requests.

## Deploy

Connect the repository to Vercel for Git-based previews and production deployments, or configure the manual **Deploy production** GitHub Actions workflow. For the workflow, set `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` and `VERCEL_TOKEN` as secrets in the GitHub `production` environment. Configure required reviewers for that environment if your plan supports them. The workflow only runs from main. Configure app environment variables in Vercel.

Database migrations are deliberately applied separately. Use a staging Supabase project for preview environments and review changes before applying them to production.

## Protect main

The project creation CLI applies a ruleset requiring a pull request, passing `ci`, resolved conversations and an up-to-date branch. Direct pushes, force pushes and deletion of main are blocked. GitHub must support rulesets for the repository and plan. A repository administrator can apply or repair the ruleset with `node scripts/protect-main.mjs OWNER/REPO`.

The ruleset permits authors to merge their own pull requests after checks pass. Increase the required approval count in the ruleset if you want independent review.
