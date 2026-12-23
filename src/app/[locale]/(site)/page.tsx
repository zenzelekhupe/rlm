import Image from "next/image";
import Link from "@/i18n/link";
import { Briefcase, FileSearch, FileText, Megaphone, MessageSquareWarning, SearchCheck, TriangleAlert } from "lucide-react";
import { HomeHero, type Announcement } from "@/components/site/home-hero";
import { AlertItem, NoticeItem, TenderItem } from "@/components/site/rows";
import { Badge, DemoBadge, LinkButton, SectionTitle } from "@/components/ui";
import { ServiceIcon } from "@/components/site/service-icon";
import { Portrait } from "@/components/site/person";
import { mediaUrl, must } from "@/lib/content";
import { getServices, getSettings, getStatistics } from "@/i18n/content";
import { telHref } from "@/lib/format";
import { effectiveTenderStatus, eventKinds, projectProgress } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { msg } from "@/i18n/translate";
import { getI18n } from "@/i18n/server";

const quickTasks = [
  { href: "/customer-care/report", label: msg("Report a problem"), icon: MessageSquareWarning },
  { href: "/customer-care/track", label: msg("Track a complaint"), icon: SearchCheck },
  { href: "/tenders", label: msg("Find a tender"), icon: FileSearch },
  { href: "/vacancies", label: msg("Apply for a job"), icon: Briefcase },
  { href: "/documents", label: msg("Get a document"), icon: FileText },
];

export default async function HomePage() {
  const { t, rich, rows, formatDate, formatShortDate, formatRand } = await getI18n();
  const now = new Date().toISOString();
  const [settings, newsR, noticesR, alertsR, tendersR, vacanciesR, projectsR, attractionsR, eventsR, leadersR, services, stats] = await Promise.all([
    getSettings(),
    publicDb.from("news").select("slug, title, summary, category, published_at, image_path, image_alt, is_demo").order("is_featured", { ascending: false }).order("published_at", { ascending: false }).limit(5),
    publicDb.from("notices").select("slug, title, category, published_on, is_demo, notice_number").order("published_on", { ascending: false }).limit(4),
    publicDb.from("service_alerts").select("*").order("starts_at", { ascending: false }).limit(6),
    publicDb.from("tenders").select("id, reference, title, closing_at, tender_status, is_demo, departments(name)").order("closing_at", { ascending: false }).limit(12),
    publicDb.from("vacancies").select("slug, title, closing_at, is_demo, reference").order("closing_at", { ascending: false }).limit(3),
    publicDb.from("projects").select("*").order("sort_order").limit(5),
    publicDb.from("attractions").select("slug, name, summary, image_path, image_alt").not("image_path", "is", null).order("sort_order").limit(6),
    publicDb.from("participation_events").select("*").order("starts_at", { ascending: false }).limit(3),
    publicDb.from("leaders").select("*").in("leadership_group", ["political", "administration"]).order("sort_order"),
    getServices(), getStatistics(),
  ]);
  const news = rows("news", must(newsR)), notices = rows("notices", must(noticesR)), tenders = rows("tenders", must(tendersR)).map((x) => ({ x, open: effectiveTenderStatus(x) === "open" })).sort((a, b) => Number(b.open) - Number(a.open)).slice(0, 3).map(({ x }) => x), vacancies = rows("vacancies", must(vacanciesR));
  const alerts = rows("service_alerts", must(alertsR)).filter((a) => a.starts_at <= now && (!a.ends_at || a.ends_at > now)).slice(0, 2);
  const projects = rows("projects", must(projectsR)), attractions = rows("attractions", must(attractionsR)), events = rows("participation_events", must(eventsR));
  const leaders = rows("leaders", must(leadersR)), heads = [...leaders.filter((l) => l.leadership_group === "political"), ...leaders.filter((l) => l.leadership_group === "administration").slice(0, 1)];
  const overview = stats.filter((s) => s.topic === "overview").slice(0, 3);
  // The first two services of every group, so that the list covers the whole municipality.
  const featured = services.filter((s) => services.filter((x) => x.service_group === s.service_group).indexOf(s) < 2);
  const urgent = alerts.find((a) => a.severity === "emergency" || a.severity === "disruption");
  const openVacancies = vacancies.filter((v) => v.closing_at > now);
  const [lead, ...moreNews] = news;
  const openTender = tenders.find((x) => effectiveTenderStatus(x) === "open");

  const announcements: Announcement[] = [
    ...(lead ? [{ label: t("News"), title: lead.title, href: `/news/${lead.slug}`, date: formatShortDate(lead.published_at) }] : []),
    ...(openTender ? [{ label: t("Open tender"), title: openTender.title, href: `/tenders/${openTender.id}`, date: t("closes {date}", { date: formatShortDate(openTender.closing_at) }) }] : []),
    ...(notices[0] ? [{ label: t("Public notice"), title: notices[0].title, href: `/notices/${notices[0].slug}`, date: formatShortDate(notices[0].published_on) }] : []),
  ];

  return (
    <>
      <HomeHero title={settings.hero_title} intro={settings.hero_intro} announcements={announcements} />

      <section aria-label={t("Common tasks")} className="wrap relative z-10 -mt-24 md:-mt-28">
        <ul className="grid grid-cols-2 bg-white shadow-[0_18px_40px_-18px_rgb(7_21_48/0.45)] sm:grid-cols-3 lg:grid-cols-5">
          {quickTasks.map(({ href, label, icon: Icon }) => (
            <li key={href} className="border-b border-r border-line last:max-sm:col-span-2">
              <Link href={href} className="group flex h-full items-center gap-4 border-b-4 border-transparent px-5 py-6 text-lg font-semibold leading-tight transition-colors hover:border-gold-500 hover:bg-navy-900 hover:text-white max-sm:flex-col max-sm:items-start lg:flex-col lg:items-start lg:pb-7 lg:pt-8">
                <Icon aria-hidden strokeWidth={1.5} className="size-9 text-gold-700 transition-colors group-hover:text-gold-400" />{t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {settings.announcement || urgent ? (
        <section aria-label={t("Important announcements")} className="wrap mt-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border border-danger/30 bg-danger-soft px-5 py-4">
            <TriangleAlert aria-hidden className="size-6 text-danger" />
            <p className="min-w-60 flex-1 font-semibold">{settings.announcement || urgent?.title}{!settings.announcement && urgent?.is_demo ? <span className="ml-3"><DemoBadge /></span> : null}</p>
            <Link href="/service-alerts" className="text-link">{t("See all service alerts")}</Link>
          </div>
        </section>
      ) : null}

      <section className="wrap mt-20 grid gap-x-16 gap-y-12 md:mt-28 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="relative pb-10 pr-8 sm:pr-24">
          <Image src="/images/municipal-offices.jpg" alt={t("Missionary Mpheni House, the head office of the municipality")} width={1100} height={790} sizes="(min-width: 1024px) 48vw, 100vw" className="aspect-4/3 w-full object-cover" />
          <Image src="/images/waterfall.jpg" alt={t("Walkers below a waterfall in the Magaliesberg")} width={420} height={420} sizes="260px" className="absolute bottom-0 right-0 aspect-square w-2/5 max-w-64 border-8 border-white object-cover" />
        </div>
        <div>
          <h2 className="text-3xl font-semibold leading-tight md:text-[2.6rem]">{t("A platinum city at the foot of the Magaliesberg")}</h2>
          <p className="mt-5 font-serif text-xl leading-relaxed">{t("Rustenburg Local Municipality serves more than half a million people across the city, its townships and its villages, from Phatsima in the west to Marikana in the east.")}</p>
          <p className="mt-4 text-muted">{t("The municipality provides water, electricity, sanitation, refuse collection, roads and community services. Its council is made up of 45 ward councillors and 45 councillors elected from party lists.")}</p>
          <dl className="mt-8 grid grid-cols-3 border-y border-line py-6">
            {overview.map((s) => (
              <div key={s.id} className="flex flex-col-reverse justify-end border-line px-4 first:pl-0 not-first:border-l"><dt className="mt-1 text-sm leading-snug text-muted">{s.label}</dt><dd className="tabular whitespace-nowrap text-xl font-semibold sm:text-3xl">{s.value}</dd></div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"><LinkButton href="/about">{t("About the municipality")}</LinkButton><Link href="/about/leadership" className="text-link">{t("Meet the leadership")}</Link></div>
        </div>
      </section>

      <section className="mt-24 bg-mist py-20 md:mt-32 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
          <div>
            <SectionTitle action={{ href: "/services", label: t("All municipal services") }}>{t("Municipal services")}</SectionTitle>
            <ul className="mt-8 grid border-t border-[#c9cfd8] sm:grid-cols-2 sm:gap-x-10">
              {featured.map(({ slug, name, summary, icon }) => (
                <li key={slug} className="group relative flex gap-4 border-b border-[#c9cfd8] py-5">
                  <ServiceIcon name={icon} className="mt-0.5 size-7 shrink-0 text-navy-800" />
                  <div><h3 className="text-lg font-semibold leading-snug"><Link href={`/services/${slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{name}</Link></h3><p className="text-[0.9375rem] text-muted">{summary}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-start bg-navy-900 p-8 text-white">
            <h2 className="text-2xl font-semibold leading-tight">{t("Something not working?")}</h2>
            <p className="mt-3 text-navy-100">{t("Log a water, electricity, road, refuse or sewer problem. You get a reference number to follow its progress.")}</p>
            <LinkButton href="/customer-care/report" variant="gold" className="mt-6 w-full">{t("Report a problem")}</LinkButton>
            <LinkButton href="/customer-care/track" variant="outlineLight" className="mt-3 w-full">{t("Track a complaint")}</LinkButton>
            <p className="mt-7 border-t border-white/20 pt-5 text-sm text-navy-100">{rich("Prefer to call? Phone <phone>{number}</phone> and choose option 2, or use the <directory>contact directory</directory>.", {
              phone: (x) => <a className="tabular font-semibold text-white underline" href={telHref(settings.customer_care)}>{x}</a>,
              directory: (x) => <Link href="/contact/directory" className="font-semibold text-white underline">{x}</Link>,
            }, { number: settings.customer_care })}</p>
          </aside>
        </div>
      </section>

      {heads.length ? (
        <section className="wrap mt-20 md:mt-28">
          <SectionTitle action={{ href: "/about/leadership", label: t("Mayoral Committee and offices") }}>{t("Your municipal leaders")}</SectionTitle>
          <ul className="mt-9 grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 lg:grid-cols-4">
            {heads.map((l) => (
              <li key={l.id} className="group relative"><div className="overflow-hidden"><Portrait leader={l} className="aspect-4/5 w-full transition-transform duration-500 group-hover:scale-[1.02]" /></div><h3 className="mt-4 text-lg font-semibold leading-snug sm:text-xl"><Link href={l.leadership_group === "administration" ? "/about/municipal-manager" : "/about/leadership"} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{l.full_name}</Link></h3><p className="text-muted">{l.position}</p></li>
            ))}
          </ul>
        </section>
      ) : null}

      {lead ? (
        <section className="wrap mt-20 md:mt-28">
          <SectionTitle action={{ href: "/news", label: t("All news") }}>{t("Latest news")}</SectionTitle>
          <div className="mt-9 grid gap-x-14 gap-y-10 lg:grid-cols-[1.35fr_1fr]">
            <article className="group relative">
              {lead.image_path ? <div className="overflow-hidden"><Image src={mediaUrl(lead.image_path)!} alt={lead.image_alt ?? ""} width={900} height={560} sizes="(min-width: 1024px) 55vw, 100vw" className="aspect-16/10 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div> : null}
              <p className="mt-5 text-sm text-muted">{t(lead.category)}, {formatDate(lead.published_at)}</p>
              <h3 className="mt-1.5 text-2xl font-semibold leading-tight md:text-3xl"><Link href={`/news/${lead.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{lead.title}</Link></h3>
              <p className="mt-3 max-w-2xl text-lg text-muted">{lead.summary}</p>
            </article>
            <div className="divide-y divide-line border-y border-line">
              {moreNews.map((n) => (
                <article key={n.slug} className="group relative py-6">
                  <p className="text-sm text-muted">{t(n.category)}, {formatDate(n.published_at)}</p>
                  <h3 className="mt-1 text-xl font-semibold leading-snug"><Link href={`/news/${n.slug}`} className="decoration-gold-500 decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{n.title}</Link></h3>
                  <p className="mt-2 text-muted">{n.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="wrap mt-20 grid gap-x-14 gap-y-14 md:mt-28 lg:grid-cols-2">
        <div>
          <SectionTitle action={{ href: "/notices", label: t("All notices") }}>{t("Public notices")}</SectionTitle>
          <ul className="mt-6 divide-y divide-line border-y border-line">{notices.map((n) => <NoticeItem key={n.slug} notice={n} />)}</ul>
        </div>
        <div className="bg-mist p-6 sm:p-9 lg:-mt-9">
          <SectionTitle action={{ href: "/service-alerts", label: t("All alerts") }}>{t("Service delivery")}</SectionTitle>
          {alerts.length ? <ul className="mt-6 space-y-4">{alerts.map((a) => <AlertItem key={a.id} alert={a} />)}</ul> : <p className="mt-6 text-lg">{t("There are no service alerts at the moment.")}</p>}
          <p className="mt-6 text-muted">{t("Refuse is collected weekly. Put your bin out before 07h00 on collection day.")} <Link href="/services/waste" className="text-link">{t("Refuse rules and landfill hours")}</Link></p>
        </div>
      </section>

      <section className="wrap mt-20 md:mt-28">
        <SectionTitle action={{ href: "/tenders", label: t("All tenders") }}>{t("Latest tenders")}</SectionTitle>
        <ul className="mt-6 divide-y divide-line border-y-2 border-navy-900">{tenders.map((x) => <TenderItem key={x.id} tender={x} />)}</ul>
      </section>

      <section className="mt-20 bg-navy-900 text-white md:mt-28">
        <div className="wrap grid gap-x-20 gap-y-12 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold leading-tight md:text-[2.6rem]">{t("Work for the people of Rustenburg")}</h2>
            <p className="mt-4 max-w-lg text-lg text-navy-100">{t("Municipal vacancies are advertised here with their requirements, closing date and application form. Applying is always free. Report anyone who asks for payment.")}</p>
            <LinkButton href="/vacancies" variant="gold" className="mt-8">{t("See vacancies")}</LinkButton>
          </div>
          <div className="lg:border-l lg:border-white/20 lg:pl-20">
            <h3 className="text-xl font-semibold">{t("Open positions")}</h3>
            <ul className="mt-3 divide-y divide-white/20 border-y border-white/20">
              {openVacancies.length ? openVacancies.map((v) => (
                <li key={v.slug} className="flex flex-wrap items-center justify-between gap-3 py-4"><Link href={`/vacancies/${v.slug}`} className="font-semibold underline-offset-4 hover:underline">{v.title}</Link>{v.is_demo ? <DemoBadge /> : <span className="text-sm text-navy-200">{t("Closes {date}", { date: formatShortDate(v.closing_at) })}</span>}</li>
              )) : <li className="py-4">{t("There are no open vacancies at the moment.")}</li>}
            </ul>
            <h3 className="mt-9 text-xl font-semibold">{t("Hand in your application")}</h3>
            <p className="mt-2 text-navy-100">{t("Reception, Missionary Mpheni House, office 159. Mark the envelope “VACANCY” with the position and reference number.")}</p>
          </div>
        </div>
      </section>

      <section className="wrap mt-20 md:mt-28">
        <SectionTitle action={{ href: "/projects", label: t("All projects") }}>{t("Development projects")}</SectionTitle>
        <p className="mt-3 max-w-2xl text-muted">{t("Capital projects reported in the 2026/27 budget speech.")}</p>
        <div className="mt-8 border-t-2 border-navy-900">
          {projects.map((p) => (
            <article key={p.id} className="grid items-baseline gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[9rem_1fr_8rem]">
              <p className="tabular text-xl font-semibold text-navy-800">{formatRand(p.budget_rand) ?? <span className="text-base font-normal text-muted">{t("Budget not listed")}</span>}</p>
              <div><h3 className="text-lg font-semibold leading-snug">{p.title}</h3><p className="text-muted">{p.summary}</p></div>
              <p className="md:text-right"><Badge tone={p.progress === "completed" ? "success" : p.progress === "in_progress" ? "gold" : "neutral"}>{t(projectProgress[p.progress])}</Badge></p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap mt-20 md:mt-28">
        <SectionTitle action={{ href: "/tourism", label: t("Tourism and attractions") }}>{t("Visit and invest")}</SectionTitle>
        <ul className="mt-8 grid auto-rows-[15rem] gap-3 sm:grid-cols-2 lg:auto-rows-[17rem] lg:grid-cols-4">
          {attractions.slice(0, 5).map((a, i) => (
            <li key={a.slug} className={`group relative overflow-hidden bg-navy-900 ${i === 0 ? "sm:col-span-2 sm:row-span-2" : ""} ${i === 1 ? "lg:col-span-2" : ""} ${i > 3 ? "hidden" : ""}`}>
              <Image src={mediaUrl(a.image_path)!} alt={a.image_alt ?? ""} fill sizes={i === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-navy-950/90 to-transparent p-5 pt-16 text-white">
                <h3 className={i === 0 ? "text-2xl font-semibold" : "text-lg font-semibold"}><Link href={`/tourism/${a.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{a.name}</Link></h3>
                {i === 0 ? <p className="mt-1 max-w-md">{a.summary}</p> : null}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-gold-100 px-6 py-7 sm:px-9">
          <p className="max-w-2xl text-lg"><strong className="font-semibold">{t("Starting or growing a business?")}</strong> {t("Apply for licences and permits online through LED Connect and get support from Local Economic Development.")}</p>
          <LinkButton href="/business">{t("Business and investment")}</LinkButton>
        </div>
      </section>

      <section className="wrap mt-20 grid gap-x-16 gap-y-12 md:mt-28 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold leading-tight sm:text-3xl md:text-[2.25rem]">{t("Governance and transparency")}</h2>
          <p className="mt-4 max-w-xl font-serif text-xl leading-relaxed">{t("You have a right to know how the municipality plans, spends and performs. Read the documents, or ask for a record under the Promotion of Access to Information Act.")}</p>
          <ul className="mt-7 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
            {[[msg("Integrated Development Plan"), "/idp"], [msg("Budgets and annual reports"), "/budgets-and-reports"], [msg("Council and ward councillors"), "/about/council"], [msg("Policies"), "/documents?category=policy"], [msg("By-laws"), "/documents?category=by_law"], [msg("Council minutes"), "/documents?category=council_document"], [msg("Tender archive and awards"), "/tenders/archive"], [msg("Request information (PAIA)"), "/privacy-and-paia#paia"]].map(([l, h]) => (
              <li key={h} className="border-b border-line"><Link href={h} className="block py-4 font-semibold text-navy-800 decoration-gold-500 decoration-2 underline-offset-4 hover:underline">{t(l)}</Link></li>
            ))}
          </ul>
        </div>
        <div className="border-t-4 border-gold-500 bg-mist p-6 sm:p-9">
          <div className="flex items-center gap-3"><Megaphone aria-hidden strokeWidth={1.5} className="size-8 text-navy-800" /><h2 className="text-2xl font-semibold leading-tight">{t("Public participation")}</h2></div>
          <ul className="mt-5 divide-y divide-[#c9cfd8]">
            {events.map((e) => (
              <li key={e.id} className="py-4"><p className="text-sm text-muted">{t(eventKinds[e.kind])}, {formatDate(e.starts_at)}{e.starts_at < now ? ` ${t("(held)")}` : ""}</p><p className="font-semibold">{e.title}</p>{e.venue ? <p className="text-muted">{e.venue}</p> : null}</li>
            ))}
          </ul>
          <Link href="/participation" className="text-link mt-4 inline-block">{t("How to take part")}</Link>
        </div>
      </section>

      <section className="wrap mt-20 md:mt-28">
        <div className="grid border-2 border-navy-900 lg:grid-cols-[1fr_1.6fr]">
          <div className="bg-navy-900 p-7 text-white sm:p-10">
            <h2 className="text-2xl font-semibold leading-tight sm:text-3xl">{t("Emergency numbers")}</h2>
            <p className="mt-3 text-navy-100">{t("If there is danger to life, phone. Do not use the online form.")}</p>
            <Link href="/contact" className="mt-6 inline-block font-semibold underline decoration-gold-400 decoration-2 underline-offset-[0.3em] hover:text-gold-400">{t("All contact details")}</Link>
          </div>
          <ul className="grid sm:grid-cols-2">
            {[[msg("Fire and disaster"), settings.emergency_fire], [msg("Law enforcement"), settings.emergency_law], [msg("Traffic"), settings.emergency_traffic], [msg("Water faults"), settings.emergency_water]].map(([l, n]) => (
              <li key={l} className="-ml-px -mt-px border border-line"><a href={telHref(n)} className="block p-6 hover:bg-mist sm:px-8"><span className="text-muted">{t(l)}</span><span className="tabular block text-2xl font-semibold">{n}</span></a></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
