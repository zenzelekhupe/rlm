import Link from "next/link";
import { LinkButton, PageHeader } from "@/components/ui";
export default function NotFound() {
  return <><PageHeader title="This page could not be found" intro="The address may be wrong, or the page may have been moved or archived." /><div className="wrap mt-6"><form action="/search" role="search" className="flex max-w-xl"><label htmlFor="nf" className="sr-only">Search the website</label><input id="nf" name="q" type="search" required className="field rounded-r-none" placeholder="What are you looking for?" /><button className="bg-navy-900 px-6 font-semibold text-white">Search</button></form><p className="mt-8 flex flex-wrap items-center gap-6"><LinkButton href="/">Go to the homepage</LinkButton><Link href="/services" className="text-link">Municipal services</Link><Link href="/contact" className="text-link">Contact us</Link></p></div></>;
}
