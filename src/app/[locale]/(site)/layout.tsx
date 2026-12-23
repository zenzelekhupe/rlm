import { connection } from "next/server";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { getSettings } from "@/i18n/content";

export default async function SiteLayout({ children }: LayoutProps<"/[locale]">) {
  // Rendered per request so that each page carries its own CSP nonce. Data is still cached.
  await connection();
  const settings = await getSettings();
  return (
    <>
      <SiteHeader settings={settings} />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <SiteFooter settings={settings} />
    </>
  );
}
