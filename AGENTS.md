# Agent instructions

Build the requested feature in the existing React, TypeScript, Vite and Tailwind application. Apply these standards to new and changed code. Keep solutions proportional to the feature.

## Workflow

- Install dependencies with `npm ci`. Run locally with `npm run dev`.
- Work on a feature branch and open a pull request into main. Never push directly to main.
- Obtain explicit authorization before production deployments or applying migrations to a hosted database.
- Keep changes focused. Preserve existing behavior and explain any necessary tradeoffs.

## Code quality and structure

- Use strict TypeScript. Prefer precise types and inference. Avoid `any`, unchecked assertions and suppressions. Explain unavoidable exceptions.
- Put reusable UI in `src/components/ui`, feature code in `src`, and shared integrations in `src/lib`. Keep components focused and extract shared logic when reuse warrants it.
- Separate data access, business rules and presentation where it improves clarity. Use descriptive names and follow existing conventions.
- Use the existing shadcn-style components and semantic HTML. Support keyboard navigation, visible focus, accessible labels and meaningful loading, empty and error states.
- Handle failures explicitly. Avoid silent catches, duplicated logic and speculative abstractions.

## Security

- Treat client input, URL parameters, uploaded files and external responses as untrusted. Validate and constrain input at the trusted server or database boundary. Enforce ownership and business rules there.
- Enforce authentication and authorization for protected operations. Check permissions for each resource and action. Never rely on hidden UI controls, client-supplied user IDs or editable user metadata for authorization.
- Keep secrets in environment or secret stores. Never commit credentials, log tokens or expose service-role keys to the browser. Variables prefixed with `VITE_` are public.
- Use parameterized queries or the Supabase query API. Avoid interpolating untrusted values into SQL, shell commands or HTML.
- Render untrusted text safely. Avoid raw HTML injection. Sanitize content when rich HTML is necessary.
- For cookie-based authentication, use secure cookie settings and protect state-changing requests against CSRF. Validate redirect destinations and external URLs.
- Return safe error messages to users. Keep sensitive details out of logs and responses.
- Review new dependencies for maintenance and security. Prefer existing libraries and keep lockfiles updated.

## Supabase and database

- Put schema changes in versioned SQL files under `supabase/migrations`. Preserve previously applied migrations and use new migrations for changes.
- Enable RLS on every application table exposed through the Supabase API. Define explicit, least-privilege policies for each allowed operation. Deny access by default.
- For user-owned records, derive ownership from `auth.uid()`. Use appropriate `USING` and `WITH CHECK` clauses to prevent cross-user reads and writes, including ownership changes.
- Grant access only to the roles that need it. Review views, RPC functions and storage policies for RLS bypass. Restrict security-definer functions and set a safe search path when they are necessary.
- Use privileged server credentials only in trusted server code. They can bypass RLS. Prefer user-scoped access for normal requests.
- Add database constraints and indexes appropriate to the data. Generate and use database types when integrating schema changes.
- Test policies with anonymous access and at least two distinct users when adding user-owned data. Verify allowed operations and denied cross-user reads and writes.

## Verification

- Add or update tests for changed behavior, including failure paths and authorization boundaries.
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before finishing. Run `npm run test:e2e` when browser testing is available.
- For database changes, test migrations and RLS locally with Supabase when Docker is available. Report any checks that could not run and why.
- Review the diff for secrets, unintended changes and missing security checks. Report remaining risks and verification results in the pull request.
