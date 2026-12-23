import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LinkList } from "@/components/site/content-blocks";
import { LinkButton, PageHeader, RichText } from "@/components/ui";
import { getDepartments, getServices, linksOf, mediaUrl, servicePhones } from "@/lib/content";
import { telHref } from "@/lib/format";

const find = async (slug: string) => (await getServices()).find((s) => s.slug === slug);
export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = await find((await params).slug);
  return s ? { title: s.name, description: s.summary } : {};
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = await find((await params).slug);
  if (!s) notFound();
  const [departments, services] = await Promise.all([getDepartments(), getServices()]);
  const department = departments.find((d) => d.id === s.department_id);
  const related = services.filter((x) => x.service_group === s.service_group && x.id !== s.id);
  const phones = servicePhones(s), links = linksOf(s);
  return (
    <>
      <PageHeader title={s.name} crumbs={[{ label: "Municipal services", href: "/services" }, { label: s.name }]} intro={s.summary} />
      <div className="wrap mt-6 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div>
          <p className="max-w-[44rem] font-serif text-xl leading-relaxed md:text-2xl">{s.intro}</p>
          {s.image_path ? <Image src={mediaUrl(s.image_path)!} alt={s.image_alt ?? ""} width={1000} height={560} priority sizes="(min-width: 1024px) 60vw, 100vw" className="mt-9 aspect-16/9 w-full max-w-[52rem] object-cover" /> : null}
          <RichText text={s.body} className="mt-10 max-w-[44rem] text-lg" />
          {links.length ? <section className="mt-12 border-t-2 border-navy-900 pt-7"><h2 className="text-2xl font-semibold">Documents and links</h2><LinkList links={links} className="mt-4" /></section> : null}
        </div>
        <aside className="space-y-8 self-start">
          {phones.length || s.report_category ? (
            <div className="bg-navy-900 p-7 text-white">
              {phones.length ? <><h2 className="text-xl font-semibold">Phone</h2><ul className="mt-3 divide-y divide-white/20">{phones.map((c) => <li key={c.name + c.phone} className="py-3"><span className="block text-navy-200">{c.name}</span><a href={telHref(c.phone)} className="tabular text-2xl font-semibold hover:underline">{c.phone}</a>{c.note ? <span className="block text-sm text-navy-200">{c.note}</span> : null}</li>)}</ul></> : null}
              {s.report_category ? <LinkButton href={`/customer-care/report?category=${s.report_category}`} variant="gold" className="mt-5 w-full">Report a problem online</LinkButton> : null}
            </div>
          ) : null}
          {department ? <p>This service is run by <Link href={`/departments/${department.slug}`} className="text-link">{department.name}</Link>.</p> : null}
          {related.length ? <div><h2 className="text-xl font-semibold">{s.service_group}</h2><ul className="mt-3 border-t border-line">{related.map((r) => <li key={r.id} className="border-b border-line"><Link href={`/services/${r.slug}`} className="block py-3 font-semibold text-navy-800 decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{r.name}</Link></li>)}</ul></div> : null}
        </aside>
      </div>
    </>
  );
}
