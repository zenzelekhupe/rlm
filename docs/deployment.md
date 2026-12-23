# Deployment

The website runs on Vercel and the database on Supabase. Do not point the municipal domain at it before the municipality approves the content in [to-confirm.md](to-confirm.md).

## 1. Supabase

1. Create a project. London (`eu-west-2`) matches the Vercel region in `vercel.json`.
2. Link and load it:
   ```bash
   npx supabase link --project-ref <ref>
   npx supabase db push --include-seed
   ```
   Leave out `--include-seed` for a site without the prepared content. Remove `./seed_demo.sql` from `supabase/config.jsonc` to leave out the demonstration complaints.
3. Under Authentication, turn off **Allow new users to sign up**, set the minimum password length to 12 and require small letters, capitals and digits. `npx supabase config push` applies the same values from `supabase/config.jsonc`; review the changes it lists first.

## 2. Vercel

Import the repository and set these variables for Production and Preview:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key |
| `SUPABASE_SECRET_KEY` | Secret key. Mark it as sensitive. Never give it a `NEXT_PUBLIC_` name |
| `FACEBOOK_PAGE_TOKEN` | Optional. Page access token for the photos of the homepage slideshow. Mark it as sensitive. See [facebook-photos.md](facebook-photos.md) |
| `NEXT_PUBLIC_SITE_URL` | The address of the website |
| `NEXT_PUBLIC_OFFICIAL_SITE` | Leave out, or `false`, for a preview |

## 3. First administrator

```bash
NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SECRET_KEY=... node scripts/create-staff.mjs --email <address> --name "<name>" --role super_admin
```

Other accounts are created at `/admin/users`.

## 4. Going live

1. Confirm the facts, the privacy text and the PAIA details.
2. Delete everything labelled as a demonstration.
3. Set `NEXT_PUBLIC_OFFICIAL_SITE=true`. This removes the preview notice and allows search engines.
4. Add the domain in Vercel, then change the DNS records with the approval of the municipality.

To undo a release, choose an earlier deployment in Vercel and select **Promote to production**. Database changes are not undone by this, so write migrations that the previous version can live with.
