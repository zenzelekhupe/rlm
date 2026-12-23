import type { Metadata } from "next";
import { Document } from "@/components/document";
import { siteMetadata, siteViewport } from "@/lib/site-metadata";

export const metadata: Metadata = { ...siteMetadata, title: { default: "Administration", template: "%s | Rustenburg administration" }, robots: { index: false, follow: false } };
export const viewport = siteViewport;

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="en-ZA">{children}</Document>;
}
