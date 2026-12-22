import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/source-serif-4/latin-400.css";
import "@fontsource/source-serif-4/latin-600.css";
import "./globals.css";
import { IS_OFFICIAL, SITE_URL } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Rustenburg Local Municipality", template: "%s | Rustenburg Local Municipality" },
  description: "Municipal services, council, tenders, vacancies, notices and documents for the people of Rustenburg.",
  robots: IS_OFFICIAL ? undefined : { index: false, follow: false },
  openGraph: { siteName: "Rustenburg Local Municipality", locale: "en_ZA", type: "website", images: ["/images/magaliesberg-mist.jpg"] },
};

export const viewport: Viewport = { themeColor: "#071530" };

// Applies saved display choices before the first paint.
const displayPreferences = `try{var d=document.documentElement,s=localStorage;var t=s.getItem("rlm-text"),c=s.getItem("rlm-contrast");if(t)d.dataset.text=t;if(c)d.dataset.contrast=c}catch(e){}`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang="en-ZA" suppressHydrationWarning>
      <head>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: displayPreferences }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
