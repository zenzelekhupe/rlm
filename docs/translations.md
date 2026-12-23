# Languages

The public website is in English, Setswana, Afrikaans and isiXhosa. The administration is in English.

**The translations were written by an AI model and have not been checked by a professional translator.** Ask fluent speakers to check them before the official launch, Setswana and isiXhosa first.

## How it works

- Every public page is one file under `src/app/[locale]`. The language is the first part of the address: `/tn/tenders`. Old addresses without a language open in the visitor's last language, or in English.
- The choice is kept in the cookie `rlm-language` for a year.
- The English sentence is the key. Components call `t("Report a problem")`, and the catalogue in `src/i18n/messages` holds the other languages. A text without a translation is shown in English.

| File | Holds |
| --- | --- |
| `interface.json` | Texts that the browser needs: menus, buttons, forms, error messages |
| `pages.json` | Fixed text of the pages |
| `content.json` | Text stored in the database: departments, services, news, facilities and so on |

## Official text stays in English

Tenders, vacancies and public notices are legal text. The website shows them in English, says so, and marks the language for screen readers. They change only when someone approves a translation in the administration. A few general phrases, such as "3 years", and six general service notices, such as the scam alert, are marked `"general": true` in the catalogue and are translated.

## Correct or approve a translation

Sign in, open **Translations**, choose the language and find the text. Correct it, confirm that a fluent speaker has checked it, and choose **Approve and publish**. It is on the website at once and replaces the catalogue. Super Administrators and Communications Officers can do this.

When someone changes an English text in the administration, its old translation no longer matches and the page shows the new English text until a new translation is approved. Filter by **Shown in English** to find these.

## For developers

- `npm run i18n:check` lists fixed texts that are missing from the catalogue, missing languages, and values such as `{date}` that were lost in a translation.
- Mark a text outside a component with `msg("...")`. Use `rich()` for a sentence with links.
- To add a language, follow the steps at the top of `src/i18n/config.ts`.
