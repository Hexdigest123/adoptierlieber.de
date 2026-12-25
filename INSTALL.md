# Installation

The API and web app share a [Bun](https://bun.com) workspace. Use Bun 1.5 or newer for the v3 lockfile and scoped overrides, and Node.js 22.19+ (22.x), 24.x or 26.x for the build tools.

## Install dependencies

```bash
bun install --frozen-lockfile
bun audit
```

`bun audit` includes development tools and the web framework. The root overrides select patched versions of esbuild for Drizzle's legacy loader and postcss-selector-parser for Tailwind Typography. The web workspace uses TypeScript 6 because `typescript-eslint` still requires its compiler API; the API uses TypeScript 7.

## Configure

```bash
cp .env.example .env
```

Both apps read the repo-root `.env` in development; `.env.example` explains every key. `SECRET_TOTP_KEY` is required for MFA. In development, mail goes to the SMTP server configured there (the defaults match the mailpit service in `docker-compose.yml`). Apply the database migrations locally once with `bun run db:migrate:local`.

The showcase serves images and videos from `src/web/static/showcase`. The API runs without R2 in both staging and production. Operations that need storage for avatars, shelter logos or animal photos return HTTP 503 until the `adoptierlieber_images` bucket binding is configured.

On Mondays at 05:00 UTC, the API emails operators a wrap of the previous Monday through Sunday (Europe/Berlin) and sends each shelter a summary if it has enquiries unanswered for over 48 hours. Maintenance runs daily at 04:00 UTC.

## Start the development server

```bash
bun run dev
```

## Other scripts

```bash
bun run check           # Type check (API and web)
bun run lint            # Formatting (API and web) and ESLint (web)
bun run --filter @adoptierlieber/web test  # Run web unit tests
bun run format          # Format API and web with Prettier
bun run deploy          # Deploy API and web
bun run deploy:staging  # Deploy to staging
bun run db:generate     # Generate Drizzle migrations (SQL, no DB access)
bun run db:migrate      # Apply migrations (production)
bun run db:migrate:staging  # Apply migrations (staging)
bun run db:migrate:local    # Apply migrations (local D1)
```

## Deployment

The API uses Wrangler (`src/api/wrangler.jsonc`). The web app uses the Cloudflare CLI (`src/web/cloudflare.config.ts`); the SvelteKit adapter writes the deployment bundle to `src/web/.cloudflare/output`. The staging script builds with `--mode staging` to select the staging domain, API URL and basic authentication.

For interactive deployment, authenticate with both `wrangler login` and `cf auth login` using the installed CLIs. CI can supply `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` to both. Store secrets on the appropriate Workers as described in `.env.example`. The staging web deployment requires `BASIC_AUTH_PASSWORD`; for a local preview of a staging build, set it in `src/web/.dev.vars.staging`.
