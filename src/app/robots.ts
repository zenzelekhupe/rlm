import type { MetadataRoute } from "next";
import { languages, localePath } from "@/i18n/config";
import { IS_OFFICIAL, SITE_URL } from "@/lib/env";
export default function robots(): MetadataRoute.Robots {
  if (!IS_OFFICIAL) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/files", ...languages.map((l) => localePath(l.code, "/customer-care/track"))] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
