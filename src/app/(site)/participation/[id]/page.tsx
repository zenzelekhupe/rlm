import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Article } from "@/components/site/news/article";
import { Facts } from "@/components/ui";
import { filePhoto } from "@/content/file-photos";
import { must } from "@/lib/content";
import { formatDate, formatDateTime } from "@/lib/format";
import { eventKinds } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

const getEvent = cache(async (id: string) => (/^[0-9a-f-]{36}$/.test(id) ? must(await publicDb.from("participation_events").select("*").eq("id", id).limit(1))[0] : undefined));

export async function generateMetadata({ params }: PageProps<"/participation/[id]">): Promise<Metadata> {
  const e = await getEvent((await params).id);
  return e ? { title: e.title, description: e.description } : {};
}

export default async function EventPage({ params }: PageProps<"/participation/[id]">) {
  const e = await getEvent((await params).id);
  if (!e) notFound();
  const council = e.kind === "council_meeting", past = new Date(e.ends_at ?? e.starts_at) < new Date();
  return (
    <Article
      id={e.id} path={`/participation/${e.id}`} title={e.title} summary={e.description} body="" category={council || e.kind === "municipal_event" ? "events" : "community"} demo={e.is_demo}
      photo={filePhoto(`${e.title} ${eventKinds[e.kind]}`)} date={<time dateTime={e.starts_at.slice(0, 10)}>{formatDate(e.starts_at)}</time>}
    >
      <section className="bg-mist p-7">
        <h2 className="text-xl font-semibold">{past ? "This meeting has taken place" : "Attend this meeting"}</h2>
        {/* The starting times of council meetings are not confirmed, so only the date is shown. */}
        <div className="mt-4"><Facts items={[["Type", eventKinds[e.kind]], ["Date", council ? formatDate(e.starts_at) : formatDateTime(e.starts_at)], ["Venue", e.venue]]} /></div>
        {e.external_url ? <p className="mt-5"><a href={e.external_url} target="_blank" rel="noreferrer" className="text-link">Read the official notice<span className="sr-only"> (opens in a new tab)</span></a></p> : null}
        <p className="mt-3"><Link href="/participation" className="text-link">All meetings and ways to take part</Link></p>
      </section>
    </Article>
  );
}
