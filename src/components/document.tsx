import { headers } from "next/headers";
import type { ReactNode } from "react";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource/source-serif-4/latin-400.css";
import "@fontsource/source-serif-4/latin-600.css";
// Setswana needs letters such as "š", which are not in the basic Latin files.
import "@fontsource/source-serif-4/latin-ext-400.css";
import "@fontsource/source-serif-4/latin-ext-600.css";
import "@/app/globals.css";

// Applies saved display choices before the first paint.
const displayPreferences = `try{var d=document.documentElement,s=localStorage;var t=s.getItem("rlm-text"),c=s.getItem("rlm-contrast");if(t)d.dataset.text=t;if(c)d.dataset.contrast=c}catch(e){}`;

/** The page shell shared by the public website and the administration. */
export async function Document({ lang, children }: { lang: string; children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: displayPreferences }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
