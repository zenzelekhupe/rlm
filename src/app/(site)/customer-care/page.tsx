import type { Metadata } from "next";
import Link from "next/link";
import { LinkButton, PageHeader } from "@/components/ui";
import { getSettings } from "@/lib/content";
import { telHref } from "@/lib/format";
import { complaintStatuses, complaintStatusHelp } from "@/lib/labels";

export const metadata: Metadata = { title: "Customer care", description: "Report a municipal problem, follow its progress or phone customer care." };

export default async function CustomerCarePage() {
  const s = await getSettings();
  return (
    <>
      <PageHeader title="Customer care" crumbs={[{ label: "Municipal services", href: "/services" }, { label: "Customer care" }]} intro="Report a problem with a municipal service and follow it until it has been resolved." />
      <div className="wrap mt-8">
        <div className="grid border-2 border-navy-900 lg:grid-cols-2">
          <section className="bg-navy-900 p-8 text-white sm:p-12"><h2 className="text-3xl font-semibold leading-tight">Report a problem</h2><p className="mt-4 max-w-md text-lg text-navy-100">Tell us what is wrong and where. You can add photos. You get a reference number at the end.</p><LinkButton href="/customer-care/report" variant="gold" className="mt-7">Start a report</LinkButton></section>
          <section className="p-8 sm:p-12"><h2 className="text-3xl font-semibold leading-tight">Track a complaint</h2><p className="mt-4 max-w-md text-lg text-muted">Use your reference number and the phone number or email address that you gave.</p><LinkButton href="/customer-care/track" className="mt-7">Check progress</LinkButton></section>
        </div>
        <div className="mt-20 grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,1fr)_23rem]">
          <section><h2 className="text-3xl font-semibold">What happens to a complaint</h2><ol className="mt-7">{Object.entries(complaintStatuses).map(([k, label], i, a) => <li key={k} className="relative flex gap-6 pb-7 last:pb-0">{i < a.length - 1 ? <span aria-hidden className="absolute left-[1.0625rem] top-9 h-full w-0.5 bg-gold-500" /> : null}<span className="tabular z-10 grid size-9 shrink-0 place-items-center rounded-full bg-navy-900 font-semibold text-white">{i + 1}</span><div><h3 className="text-xl font-semibold">{label}</h3><p className="text-muted">{complaintStatusHelp[k as keyof typeof complaintStatusHelp]}</p></div></li>)}</ol></section>
          <aside className="self-start bg-mist p-7"><h2 className="text-xl font-semibold">Phone customer care</h2><p className="mt-3"><a href={telHref(s.customer_care)} className="tabular text-3xl font-semibold text-navy-900 hover:underline">{s.customer_care}</a></p><p className="mt-3">Choose option 2. Then choose 1 to log a complaint or 2 to follow up.</p><h2 className="mt-8 text-xl font-semibold">In an emergency</h2><p className="mt-2">For fire, injury, exposed electricity or danger to life, phone <a href={telHref(s.emergency_fire)} className="tabular text-link">{s.emergency_fire}</a> or 112 from a cellphone.</p><p className="mt-6"><Link href="/contact" className="text-link">All contact details</Link></p><p className="mt-2"><Link href="/contact/directory" className="text-link">Contact directory</Link></p></aside>
        </div>
      </div>
    </>
  );
}
