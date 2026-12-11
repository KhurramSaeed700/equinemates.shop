# Development and handoff

## Environment

.env.example documents variable names and placeholders. Never print .env.local values, commit keys, or copy production credentials into documentation.

| Integration | Configuration and verification |
| --- | --- |
| PostgreSQL | DATABASE_URL is required by lib/prisma.ts. Confirm connectivity before testing catalog routes. |
| Clerk | Use matching development instance keys on localhost. Verify production instance domain configuration on the deployed domain. |
| Admin access | SUPER_ADMIN_EMAILS bootstraps owner access. Regular admins are managed through the database and /super-admin. |
| R2 | Use the R2 variables in .env.example. Restart after changing R2_PUBLIC_BASE_URL because next.config.ts derives allowed remote hosts. |
| Email | SMTP and contact email settings configure delivery. Verify delivery separately from form success. |
| Currency | EXCHANGE_RATE_API_KEY enables live rates. Inspect currency-service.ts for fallback behavior. |
| Newsletter | Brevo variables configure optional newsletter synchronization. |
| Shopify | Optional store domain, storefront token, variant map, and customer account URL are documented in .env.example. |

The public contact address is info@equinemates.com. The server's contact recipient is configured separately through its email service/environment.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm exec prisma generate
pnpm dev --port 3000
pnpm exec eslint path/to/changed-file.tsx
pnpm exec tsc --noEmit
git diff --check
pnpm build
```

Use focused checks appropriate to the change. Build requires environment configuration and may access external services. Report errors and unfinished checks accurately.

pnpm-workspace.yaml contains dependency build approvals. Investigate ignored-build errors against that file and the active pnpm version. Avoid blanket approval of every dependency.

Before starting another server, check whether port 3000 already serves this checkout. Changes from another thread appear when both threads use the same working tree. Separate checkouts require an explicit integration step.

## Common failures

- Missing DATABASE_URL can fail during module initialization, including routes that obtain shared navigation data.
- Clerk keys from different instances or domain-restricted production keys can prevent sign-in. Diagnose the browser error and Clerk configuration before editing login styling.
- Product images can fail at the R2 source, image proxy, or Next image-host configuration. Check the actual image URL and response.
- Account loading should settle into the complete interface or a recoverable error. Avoid indefinite white screens.
- HTTP 200 confirms a response. Verify the requested UI, selected image, state change, or persistence separately.

## Data-changing tools

scripts/ contains catalog seed, restoration, pruning, availability auditing, and R2 cleanup utilities. Read a script before executing it. Determine the target database/bucket and mutation scope. Setup does not require running catalog seed, pruning, cleanup, or database reset commands.

For schema changes, inspect prisma.config.ts and the project's migration history before choosing a migration command. Never reset a shared database to resolve a local setup error.

## Handoff checklist

Record the task outcome, relevant files, checks and results, remaining blockers, and current Git state. Distinguish local edits, commits, remote pushes, and deployment status. Keep secrets and machine-specific credentials out of handoffs.

Update the codebase map when ownership or routes change. Update preferences when the user makes a durable UI or interaction decision. Use Git history for detailed implementation history rather than copying diffs into documentation.
