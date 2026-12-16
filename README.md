# Equinemates

Next.js 16 App Router storefront and wholesale site, built with React 19, TypeScript, Prisma/PostgreSQL, Clerk, and Cloudflare R2. Uses pnpm.

## Start here

- [Setup and checks](docs/DEVELOPMENT.md)
- [Architecture and task-to-file map](docs/CODEBASE_MAP.md)
- [UI preferences and decision history](CODEX_UI_PREFERENCES.md)
- [Agent working instructions](AGENTS.md)
- [Content protection and limitations](docs/CONTENT_PROTECTION.md)

## Local development

Use a supported Node.js runtime for Next.js 16 and the pnpm version compatible with the checked-in lockfile. Existing development has used Node 24 and pnpm 11.

Copy .env.example to .env.local only when the local file does not already exist. Fill in the required database and Clerk development credentials using your team's secure credential source.

```bash
pnpm install --frozen-lockfile
pnpm exec prisma generate
pnpm dev --port 3000
```

Open http://localhost:3000/dev for the developing storefront or http://localhost:3000/wholesale for business enquiries.

## Public routes

| Route | Purpose |
| --- | --- |
| / | Branded coming-soon page |
| /dev | Developing storefront homepage |
| /wholesale | Wholesale landing page |
| /b2b | Permanent redirect to /wholesale |
| /wholesale/quote | Detailed quote request |
| /products | Product browsing |
| /products/[slug] | Product details |
| /account | Clerk sign-in and customer account |
| /admin | Product and operational administration |
| /super-admin | Admin access management |

Production site is https://equinemates.com. Vercel project is equinemates-shop in khurrams-projects. Check deployment status before claiming a local edit is live.

## Contributing

Use the existing route → component → server service structure. Read the task map before searching broadly. Keep changes scoped and preserve other contributors' uncommitted work. Add durable user decisions to the preferences file.

Prisma-backed catalog, account, and order data coexist with legacy in-memory helpers. Check a route's imports before changing storage behavior. A successful page response alone does not verify authentication, database writes, payments, or email delivery.
