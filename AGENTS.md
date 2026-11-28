# Repository Guidelines

## Project Structure

Stoic API is a Next.js App Router project. The landing page, layout, global Tailwind styles, and favicon live in `app/`. The API handlers live in `app/api/quotes/`, with a `route.ts` for the combined endpoint and one in each author directory. Shared UI lives in `components/`, React hooks in `hooks/`, and shared TypeScript types in `types.ts`. The Prisma client setup, rate limiter, and quote importer live in `lib/`. Keep the database schema and migrations in `prisma/` and regenerate the client in `generated/prisma/` through Prisma.

## Local Development

Set `DATABASE_URL` in an ignored `.env` file and point it at a development PostgreSQL database. The install hook generates the Prisma client and applies pending migrations to that database.

- `pnpm install` installs dependencies and runs the setup hook.
- `pnpm dev` starts the Turbopack development server at `http://localhost:3000`.
- `pnpm build` builds the production app. `pnpm start` serves that build locally.
- `pnpm lint` runs Oxlint. `pnpm fmt:check .` checks formatting, and `pnpm fmt .` applies it.
- `pnpm scrape` imports quotes into the configured database using Puppeteer.

## Coding Style

Use strict TypeScript, two-space indentation, and single quotes in TypeScript and JSX. Name components in PascalCase (`FetchQuote.tsx`) and hooks with a `use` prefix (`useQuotes.ts`). Follow `.oxfmtrc.json` for import and Tailwind class ordering. Use the `@/` alias for root-relative imports.

## Testing

The repository has no automated test suite or coverage threshold. Run lint, formatting checks, and the production build before opening a PR. With quote data in your local database, smoke-test API changes with `curl 'http://localhost:3000/api/quotes?max=2'` and `curl 'http://localhost:3000/api/quotes/marcus?random'`. Confirm the first returns an array of at most two quotes and the second returns one Marcus Aurelius quote. Check UI changes on the local landing page.

## Commits and Pull Requests

Whenever the user requests Git commits, delegate the task to the committer subagent. Wait for it to finish and report the results.
