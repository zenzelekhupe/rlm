# Rustenburg Local Municipality website and administration

A public website and staff administration for Rustenburg Local Municipality, built with Next.js, React, TypeScript, Tailwind CSS and Supabase.

This is a development preview. It does not replace https://www.rustenburg.gov.za, and it says so at the top of every page until `NEXT_PUBLIC_OFFICIAL_SITE=true` is set.

## What it does

- **Public website:** a news magazine with a slideshow and categories, notices, service alerts, tenders, vacancies, a library of more than 2,000 official documents, a tender archive, services, departments, leadership, council, libraries and facilities, IDP, budgets, tourism, projects, photo gallery, search and a contact directory.
- **Four languages:** English, Setswana, Afrikaans and isiXhosa, each with its own addresses (`/en`, `/tn`, `/af`, `/xh`). See [docs/translations.md](docs/translations.md).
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
| `src/app/[locale]/(site)` | Public pages |
| `src/i18n` | Languages: addresses, translator and the catalogue of translations |
| `src/app/admin` | Administration |
| `src/lib/admin/resources.ts` | The fields, columns and options of every content editor |
| `src/lib/labels.ts` | Statuses, categories and role names |
| `supabase/migrations` | Tables, access rules and storage |
| `supabase/seed.sql` | Published content, with the source of each record |
| `supabase/seed_official.sql` | Services, facilities, contacts, council and other facts brought over from the official website |
| `supabase/seed_official_documents.sql` | The document library and tender archive, linked to the official files |
| `supabase/seed_news_magazine.sql` | Categories, photos, captions and links of the news stories |
| `supabase/seed_places.sql` | Places to visit, their types and photos |
| `supabase/seed_photos.sql` | Photos supplied in December 2026: gallery, pages, and the festive season message |
| `src/content/municipal-photos.ts` | The same photos for the slideshows, with captions and descriptions |
| `src/content/places.ts` | Positions of the libraries and other places on the maps, and places run by others such as police stations |
| `src/components/site/map` | The dotted map. `raster.ts` holds the outline, towns and main roads |
| `src/content/photo-places.ts` | Which gallery photos the homepage slideshow leaves out, and which show the same place |
| `docs/facebook-photos.md` | How the slideshow takes photos from the municipality's Facebook page |
| `src/content/file-photos.ts` | Which file photo a notice, project, meeting, vacancy or tender gets |
| `supabase/seed_demo.sql` | Clearly labelled demonstration complaints |
| `supabase/preview/schema.sql` | Read-only copy of the content tables for online previews |

## Preview content

New content can be reviewed online before the live website shows it.

1. Run `./scripts/preview-schema.sh` after a migration changes a content table. It writes `supabase/preview/schema.sql`.
2. Run that file on the hosted database, then the seed files with `public.` and the `search_path` changed to `preview`, without the lines that mention `audit_logs` or the `write_audit` trigger.
3. Add `preview` to the exposed schemas of the hosted API.
4. Set `NEXT_PUBLIC_CONTENT_SCHEMA=preview` for the Preview environment in Vercel only.

The preview is read-only. Forms and staff sign-in do not work there. After approval, run the new migrations and seed files on `public`, deploy to production, then drop the `preview` schema.

More: [database](docs/database.md), [deployment](docs/deployment.md), [operations and security](docs/operations.md), [future integrations](docs/integrations.md), [facts to confirm](docs/to-confirm.md).
