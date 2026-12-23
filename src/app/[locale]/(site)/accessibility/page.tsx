import { PageHeader, RichText } from "@/components/ui";
import { msg } from "@/i18n/translate";
import { getI18n, pageMetadata } from "@/i18n/server";
export const generateMetadata = pageMetadata("Accessibility");
const text = msg(`This website is designed so that as many people as possible can use it, on any device, with a keyboard, a screen reader or enlarged text. We aim to meet level AA of the Web Content Accessibility Guidelines (WCAG) 2.2.

## Change how the site looks

- Choose Accessibility at the top of any page to make text larger or increase contrast. On a phone, open the menu.
- Your browser can also enlarge pages. Press Ctrl and plus on Windows, or Command and plus on a Mac.
- Movement is switched off if your device is set to reduce motion.

## Use a keyboard

- Press Tab to move through links and buttons, and Enter to choose one.
- The first Tab on each page shows a link that skips to the main content.
- Press Escape to close a menu.

## Known limitations

- Many municipal documents are scanned PDF files. Screen readers may not be able to read them.
- Notices and documents are mostly available in English only.

## Ask for help

If you cannot read a document or use a part of this website, phone the switchboard on 014 590 3111 and choose option 2 for customer care. Say which page or document you need and which format works for you.`);
export default async function Page() {
  const { t, content } = await getI18n();
  return <><PageHeader title={t("Accessibility")} crumbs={[{ label: t("Accessibility") }]} /><div className="wrap mt-6"><RichText text={content(text)} className="max-w-[44rem] text-lg" /></div></>;
}
