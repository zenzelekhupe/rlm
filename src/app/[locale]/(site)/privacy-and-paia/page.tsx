import Link from "@/i18n/link";
import { FileLink } from "@/components/site/files";
import { PageHeader, RichText } from "@/components/ui";
import { must } from "@/lib/content";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = pageMetadata("Privacy policy and PAIA", "How this website uses personal information, and how to request municipal records.");

const privacy = msg(`This policy explains how personal information given on this website is used, in line with the Protection of Personal Information Act, 4 of 2013 (POPIA).

## What we collect

- When you report a problem: your name, phone number, email address if you give one, ward, the location and description of the problem, and any photos you add.
- When you send a message: your name, email address, phone number if you give one, and your message.
- To prevent abuse of our forms: a scrambled code made from your internet address. The address itself is not stored, and the code is deleted after about two days.

The website does not use advertising or tracking cookies. One cookie remembers the language that you chose. Your text size and contrast choices are kept on your own device. Staff who sign in receive a cookie that keeps them signed in.

## Why we collect it

We use your details only to handle your complaint or message, to contact you about it, and to report on service delivery. Reports show totals, not names.

## Who can see it

- Customer care and the department that handles your complaint.
- Department managers see complaints for their own department only.
- The public tracking page never shows your name, contact details, photos or internal notes.

## How we protect it

Information is encrypted while it is sent and stored. Access depends on a staff member's role, and changes are recorded in an audit log. Location details stored in photos are removed before they are uploaded.

## Your rights

You may ask what information we hold about you, ask us to correct or delete it, or object to its use. Phone 014 590 3111 or write to the Information Officer at PO Box 16, Rustenburg, 0300. You may also complain to the Information Regulator at inforegulator.org.za.`);

const paia = msg(`The Promotion of Access to Information Act, 2 of 2000 (PAIA) gives you the right to ask for records held by the municipality.

- Read the PAIA manual to see which records are held and which are already available.
- Complete the request form prescribed under PAIA. Describe the record clearly and say how you want to receive it.
- Hand it in at Missionary Mpheni House, or post it to the Information Officer at PO Box 16, Rustenburg, 0300.
- The municipality must normally answer within 30 days. A fee may apply.`);

export default async function PrivacyPage() {
  const { t, content } = await getI18n();
  const manual = must(await publicDb.from("documents").select("slug, document_versions(id, size_bytes, external_url, mime_type, is_current)").eq("slug", "paia-manual").limit(1))[0];
  const file = manual?.document_versions.find((v) => v.is_current);
  return (
    <>
      <PageHeader title={t("Privacy policy and PAIA")} crumbs={[{ label: t("Privacy and PAIA") }]} intro={t("How this website uses your personal information, and how to request records from the municipality.")} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <section id="privacy"><h2 className="text-3xl font-semibold">{t("Privacy policy")}</h2><RichText text={content(privacy)} className="mt-6 max-w-[44rem]" /></section>
          <section id="paia" className="mt-20 border-t-2 border-navy-900 pt-10"><h2 className="text-3xl font-semibold">{t("Request information under PAIA")}</h2><RichText text={content(paia)} className="mt-6 max-w-[44rem]" />{file ? <div className="mt-8 max-w-[44rem]"><FileLink file={{ href: `/files/document/${file.id}`, title: t("PAIA manual"), mime: file.mime_type, size: file.size_bytes, external: Boolean(file.external_url) }} /></div> : null}</section>
        </div>
        <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">{t("On this page")}</h2><ul className="mt-3 space-y-2"><li><a href="#privacy" className="text-link">{t("Privacy policy")}</a></li><li><a href="#paia" className="text-link">{t("Request information under PAIA")}</a></li></ul><h2 className="mt-8 text-xl font-semibold">{t("Information Officer")}</h2><p className="mt-2">{t("The Municipal Manager is the Information Officer of a municipality under PAIA.")}</p><p className="mt-2"><a href="mailto:munman@rustenburg.gov.za" className="text-link break-all">munman@rustenburg.gov.za</a></p><p className="mt-6"><Link href="/documents" className="text-link">{t("Documents that are already public")}</Link></p></aside>
      </div>
    </>
  );
}
