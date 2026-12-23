# Operations and security

## Protection in place

- Row Level Security on every table, tested by `npm run test:db`.
- The secret key is used on the server only, for submissions, tracking, signed links, rate limits and staff accounts.
- Sign-in is limited by address and by account. Public sign-up is off. Deactivated staff lose access at once.
- Complaints, photos, tracking and contact messages are rate limited, with a hidden field and a timing check against bots. Addresses are stored only as a keyed hash, for two days.
- A strict Content Security Policy with a new nonce for each request, plus the usual security headers.
- An audit log that nobody can edit. Personal details of residents are recorded as "changed", never copied.

## Personal information (POPIA)

Complaints store a name, a phone number and an optional email address with the time of consent. Photos lose their location data in the browser before upload. The CSV export leaves out contact details. A Super Administrator can erase a complaint with its photos, notes and history. The municipality must still approve a retention period and the privacy text.

## Backups

1. **Daily:** Supabase keeps daily backups on the Pro plan for seven days. Point-in-time recovery is an extra option, and it is worth it once residents use the site.
2. **Weekly:** keep a copy outside Supabase. `npx supabase db dump --linked -f backup.sql` saves the structure, and the same command with `--data-only` saves the data. Encrypt it, because it contains personal information.
3. **Files:** database backups do not include uploaded files. Copy the three buckets on the same schedule.
4. **Every three months:** restore a copy to a new project, and check sign-in, one complaint and one document.

## Regular work

| When | What |
| --- | --- |
| Daily | Check submitted complaints and contact messages |
| Monthly | Review staff accounts and the audit log, install security updates, run all checks |
| When someone leaves | Switch off the account at `/admin/users` on the same day |

## Known limits

- Reference numbers appear on screen. No SMS or email is sent.
- Replaced photos and abandoned uploads stay in storage until they are removed there.
- Two-step sign-in for staff is not built. Supabase supports it, and it is recommended before launch.

## The news magazine

- **Stories** are written under News in the administration. Choose a category, add a photo, and tick "Featured story" to put the story in the slideshow. Up to six featured stories rotate, newest first.
- **Schedule a story:** set Visibility to Published with a future publication date. The list shows it as Scheduled and the public sees it from that moment, within about a minute.
- **Photos that do not show the event:** tick "This is a file photo". The website then says "File photo" on the picture and under it.
- **Links under a story:** one on each line, as text | address. An address such as /news/name-of-story links to another article.
- **Notices, projects, meetings, vacancies and tenders** join the magazine from their own records. Do not write a second story for them. Closed vacancies and tenders, and past meetings, leave the front page but stay in their category. A meeting whose title begins a story's title is not listed twice.
