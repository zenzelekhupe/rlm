import type { Metadata, Viewport } from "next";
import { IS_OFFICIAL, SITE_URL } from "@/lib/env";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Rustenburg Local Municipality", template: "%s | Rustenburg Local Municipality" },
  robots: IS_OFFICIAL ? undefined : { index: false, follow: false },
};
export const siteViewport: Viewport = { themeColor: "#071530" };
