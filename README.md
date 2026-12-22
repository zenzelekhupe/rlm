# Rustenburg Local Municipality website and administration

A public website and staff administration for Rustenburg Local Municipality, built with Next.js, React, TypeScript, Tailwind CSS and Supabase.

This is a development preview. It does not replace https://www.rustenburg.gov.za, and it says so at the top of every page until `NEXT_PUBLIC_OFFICIAL_SITE=true` is set.

## What it does

- **Public website:** news, notices, service alerts, tenders, vacancies, documents, departments, leadership, council, IDP, budgets, tourism, projects, search and contact.
- **Customer care:** residents report a problem with photos, receive a reference number and follow the progress.
- **Administration at `/admin`:** seven staff roles, complaint handling, publishing, document versions, reports, users, settings and an audit log.

## Run it on your computer

You need Node.js 22 or later and Docker.

```bash
npm install
cp .env.example .env.local
npx supabase start          # prints the local address and keys; copy them to .env.local
npx supabase db reset       # creates the tables and loads the content
npm run dev                 # http://localhost:3000
```

Create the first administrator. The temporary password is printed once.

```bash
node --env-file=.env.local scripts/create-staff.mjs --email you@example.org --name "Your Name" --role super_admin
```

## Check it

| Command | What it checks |
| --- | --- |
| `npm run lint` and `npm run typecheck` | Code quality and types |
| `npm test` | Dates, validation, uploads, exports |
| `npm run test:db` | Who may read and change what, in the database itself |
| `npm run build && npm run test:e2e` | Every page on three screen sizes, accessibility rules, resident and staff journeys |

The browser tests need the local database and the test staff from `scripts/seed-test-staff.sh`. They never use a hosted project.

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/(site)` | Public pages |
| `src/app/admin` | Administration |
| `src/lib/admin/resources.ts` | The fields, columns and options of every content editor |
| `src/lib/labels.ts` | Statuses, categories and role names |
| `supabase/migrations` | Tables, access rules and storage |
| `supabase/seed.sql` | Published content, with the source of each record |
| `supabase/seed_demo.sql` | Clearly labelled demonstration complaints |

More: [database](docs/database.md), [deployment](docs/deployment.md), [operations and security](docs/operations.md), [future integrations](docs/integrations.md), [facts to confirm](docs/to-confirm.md).
