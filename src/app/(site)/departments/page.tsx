import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { getDepartments } from "@/lib/content";
import { telHref } from "@/lib/format";

export const metadata: Metadata = { title: "Departments", description: "The directorates of Rustenburg Local Municipality and how to reach them." };

export default async function DepartmentsPage() {
  const departments = await getDepartments();
  return (
    <>
      <PageHeader title="Departments" crumbs={[{ label: "Departments" }]} intro="Each directorate is responsible for a group of services. Choose one to see what it does and who to phone." />
      <ul className="wrap mt-6 grid border-t-2 border-navy-900 md:grid-cols-2 md:gap-x-14">
        {departments.map((d) => (
          <li key={d.id} className="flex flex-col border-b border-line py-8">
            <h2 className="text-2xl font-semibold leading-snug"><Link href={`/departments/${d.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{d.name}</Link></h2>
            <p className="mt-2 max-w-xl flex-1 text-lg text-muted">{d.summary}</p>
            <p className="mt-4 flex flex-wrap gap-x-8 gap-y-1">{d.head_name ? <span>{d.head_title}: <strong className="font-semibold">{d.head_name}</strong></span> : <span className="text-muted">{d.head_title}: not listed</span>}{d.phone ? <a href={telHref(d.phone)} className="tabular text-link">{d.phone}</a> : null}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
