# Database

PostgreSQL on Supabase. The migrations in `supabase/migrations` run in order:

1. `core_schema`: types, tables, constraints and indexes.
2. `access_control`: role permissions, audit log, complaint workflow and server functions.
3. `content_policies`: Row Level Security, grants, search, document versions and reports.
4. `storage`: file buckets and their rules.

## Tables

| Group | Tables |
| --- | --- |
| Staff | `profiles` (one per login), `role_permissions` |
| Municipality | `departments`, `wards`, `councillors`, `leaders` |
| Publishing | `news`, `notices`, `service_alerts`, `projects`, `attractions`, `participation_events` |
| Opportunities | `tenders`, `vacancies`, `attachments` |
| Library | `documents`, `document_versions` |
| Customer care | `complaints`, `complaint_events`, `complaint_notes`, `complaint_photos`, `contact_messages` |
| System | `site_settings`, `audit_logs`, `private.rate_limits` |

Published content has a status of `draft`, `published` or `archived`. The public can read `published` records only, and only from their publication date.

## Roles

`R` reads, `W` reads and changes.

| Section | Super Admin | Municipal Manager | Communications | HR | SCM | Department Manager | Customer Care |
| --- | --- | --- | --- | --- | --- | --- | --- |
| News, documents, tourism, participation, leadership | W | R | W | | | | |
| Notices, projects | W | W | W | | | | |
| Service alerts | W | W | W | | | W | R |
| Tenders | W | R | | | W | | |
| Vacancies | W | R | | W | | | |
| Complaints | W | W | | | | W, own department | W |
| Departments | W | W | | | | W, own department | |
| Contact messages | W | R | W | | | | W |
| Reports | W | R | | | | R, own department | R |
| Users, audit log | W | R | | | | | |
| Website settings | W | | | | | | |

The table `role_permissions` holds this matrix, and `private.can(module, write)` applies it in every policy. The pages check it too, but the database has the final word. A person with a temporary password cannot change anything until they choose their own.

## Complaints

`submitted → received → assigned → in progress → resolved → closed`. The database only allows forward moves, and reopening a resolved or closed complaint. A department is needed before `assigned`, and a description of the resolution before `resolved`. Staff cannot edit what the resident wrote.

Every change is added to `complaint_events`. Its `public_message` is shown to the resident. Its `internal_summary` and all of `complaint_notes` are for staff only. Residents never read these tables: `track_complaint` runs on the server, needs the reference and the phone number or email, and returns no names or notes.

## Files

| Bucket | Access |
| --- | --- |
| `media` | Public photos |
| `documents` | Private. `/files/...` checks the record, then gives a link that lasts two minutes |
| `complaint-photos` | Private. Staff who can open the complaint get a link that lasts ten minutes |

The server reads the first bytes of every upload and refuses files that are not what they claim to be.

## Changing the schema

```bash
npx supabase migration new describe_the_change
npx supabase db reset && npm run db:types && npm run test:db
```
