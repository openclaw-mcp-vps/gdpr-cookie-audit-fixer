# Build Task: gdpr-cookie-audit-fixer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: gdpr-cookie-audit-fixer
HEADLINE: Auto-fix GDPR cookie compliance violations
WHAT: Scans websites for GDPR cookie violations and generates compliant cookie banners with legal documentation
WHY: GDPR fines average €1.2M, cookie compliance is most common violation for small businesses
WHO PAYS: EU-facing websites and agencies
NICHE: legal-compliance
PRICE: $$19/mo

ARCHITECTURE SPEC:
A Next.js web app that crawls websites to detect GDPR cookie violations, generates compliant cookie banners with customizable templates, and provides legal documentation. Users input their domain, receive an audit report, and can purchase auto-generated compliance solutions.

PLANNED FILES:
- app/page.tsx
- app/audit/page.tsx
- app/dashboard/page.tsx
- app/api/scan-website/route.ts
- app/api/generate-banner/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- components/AuditForm.tsx
- components/ViolationReport.tsx
- components/CookieBannerPreview.tsx
- components/LegalDocuments.tsx
- lib/website-scanner.ts
- lib/gdpr-analyzer.ts
- lib/banner-generator.ts
- lib/lemonsqueezy.ts
- lib/database.ts

DEPENDENCIES: next, tailwindcss, puppeteer, cheerio, @lemonsqueezy/lemonsqueezy.js, prisma, @prisma/client, zod, react-hook-form, lucide-react, recharts

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/gdpr-cookie-audit-fixer
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019e9e6f-90df-7550-87d8-9dd0a4111bc2
--------
user
# Build Task: gdpr-cookie-audit-fixer

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: gdpr-cookie-audit-fixer
HEADLINE: Auto-fix 
Please fix the above errors and regenerate.