# Future integrations

None of these is built or simulated. The website sends residents to the official channels instead. This page records how each one fits.

**General rule.** Add an `outbox` table that is filled in the same transaction as the change that causes a message. A scheduled job sends the rows and records the result, so a slow provider never blocks a resident. Incoming webhooks get a route under `src/app/api/<provider>/`, check the signature first, and store the provider's own event ID as unique so that a repeated event does nothing.

| Integration | How it connects | Needed first |
| --- | --- | --- |
| SMS | `outbox` rows created with each `complaint_events` row that has a public message | Provider, sender name, consent wording |
| WhatsApp Business | The same `outbox` with approved templates. Incoming messages call `submit_complaint` | Verified business account, template approval |
| Municipal billing | A read-only service that maps a verified resident to an account. Balances are fetched when needed and not stored | Resident identity check, access to the financial system, a data agreement |
| Online payments | A hosted payment page, so that card details never reach this system. Only the signed webhook marks a payment as received | Payment provider, reconciliation with the finance office |
| Maps and GIS | Complaints already store latitude, longitude and ward. PostGIS and ward boundaries can find the ward automatically | Official boundary files |
