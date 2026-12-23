"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Activity, BedDouble, Bell, Briefcase, Building2, CalendarDays, ExternalLink, FileText, FolderKanban, Gavel, HardHat, Images, Landmark, Languages, LayoutDashboard, Library, LogOut, Map as MapIcon, Mail, Megaphone, Menu, MessageSquareWarning, Mountain, Newspaper, PanelsTopLeft, Phone, Settings, Sigma, ChartColumn, UserCog, Users, Wrench, X, type LucideIcon } from "lucide-react";
import { cx } from "@/components/ui";
import { signOut } from "@/lib/admin/session";

const icons: Record<string, LucideIcon> = {
  dashboard: LayoutDashboard, complaints: MessageSquareWarning, messages: Mail, news: Newspaper, notices: Megaphone, alerts: Bell, tenders: Gavel, vacancies: Briefcase, documents: FileText,
  projects: HardHat, participation: CalendarDays, tourism: Mountain, departments: Building2, leaders: Landmark, councillors: Users, wards: MapIcon, listings: BedDouble, services: Wrench, facilities: Library, contacts: Phone, sections: PanelsTopLeft, statistics: Sigma, photos: Images, translations: Languages, users: UserCog, reports: ChartColumn, audit: Activity, settings: Settings,
};
export type NavGroup = { title: string; items: { href: string; label: string; icon: string; count?: number }[] };

export function Shell({ groups, name, role, children }: { groups: NavGroup[]; name: string; role: string; children: React.ReactNode }) {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const active = (href: string) => (href === "/admin" ? path === href : path === href || path.startsWith(`${href}/`));
  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only z-50 bg-white px-4 py-3 font-semibold focus:not-sr-only focus:absolute">Skip to content</a>
      <aside className="bg-navy-950 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-3 px-5 py-3 lg:py-5">
          <Link href="/admin" className="flex items-center gap-3"><span className="block bg-white px-2 py-1.5"><Image src="/images/logo.png" alt="Rustenburg Local Municipality" width={225} height={90} className="h-10 w-auto object-contain" /></span><span className="text-sm font-semibold">Admin</span></Link>
          <button type="button" aria-expanded={open} aria-controls="admin-nav" onClick={() => setOpenOn(open ? null : path)} className="grid size-11 place-items-center border border-white/40 lg:hidden">{open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}<span className="sr-only">Menu</span></button>
        </div>
        <nav id="admin-nav" aria-label="Administration" className={cx("px-3 pb-6 lg:block lg:min-h-0 lg:flex-1 lg:overflow-y-auto", open ? "block" : "hidden")}>
          {groups.map((g) => (
            <div key={g.title} className="mt-4 first:mt-0">
              {g.title ? <p className="px-3 pb-1 text-sm text-navy-200">{g.title}</p> : null}
              <ul>{g.items.map((i) => {
                const Icon = icons[i.icon] ?? FolderKanban;
                return <li key={i.href}><Link href={i.href} aria-current={active(i.href) ? "page" : undefined} className={cx("flex min-h-10 items-center gap-3 border-l-[3px] px-3 text-[0.9375rem] transition-colors", active(i.href) ? "border-gold-400 bg-navy-800 font-semibold" : "border-transparent hover:bg-navy-900")}><Icon aria-hidden className="size-[1.125rem] shrink-0 text-gold-400" />{i.label}{i.count ? <span className="tabular ml-auto rounded-xs bg-gold-400 px-1.5 text-xs font-semibold leading-5 text-navy-950">{i.count}<span className="sr-only"> waiting</span></span> : null}</Link></li>;
              })}</ul>
            </div>
          ))}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="flex min-h-14 flex-wrap items-center justify-end gap-x-6 gap-y-1 border-b border-line bg-white px-5 py-2 text-sm lg:px-8">
          <a href="/" target="_blank" className="mr-auto inline-flex min-h-10 items-center gap-2 font-semibold underline-offset-4 hover:underline"><ExternalLink aria-hidden className="size-4" />View website</a>
          <span className="leading-tight"><strong className="font-semibold">{name}</strong><span className="block text-muted">{role}</span></span>
          <Link href="/admin/password" className="font-semibold underline-offset-4 hover:underline">Change password</Link>
          <form action={signOut}><button className="inline-flex min-h-10 items-center gap-2 font-semibold underline-offset-4 hover:underline"><LogOut aria-hidden className="size-4" />Sign out</button></form>
        </div>
        <main id="main" tabIndex={-1} className="mx-auto max-w-[84rem] px-5 py-7 outline-none lg:px-8">{children}</main>
      </div>
    </div>
  );
}
