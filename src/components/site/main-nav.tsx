"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { activeSection, navigation, type NavItem } from "@/content/navigation";
import { telHref } from "@/lib/format";
import { DisplayOptions } from "./accessibility-menu";
import { SocialLinks } from "./social-links";
import { useDismiss } from "./use-dismiss";

function DesktopItem({ item, active, open, setOpen, end }: { item: NavItem; active: boolean; open: boolean; end: boolean; setOpen: (href: string | null) => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const state = active ? "after:scale-x-100 text-navy-900" : "after:scale-x-0 hover:after:scale-x-100";
  const bar = "relative after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-gold-500 after:transition-transform after:duration-200";
  if (!item.children) {
    return <li className="flex"><Link href={item.href} aria-current={active ? "page" : undefined} className={`flex items-center text-nowrap px-1.5 min-[86rem]:px-2.5 ${bar} ${state}`}>{item.label}</Link></li>;
  }
  const id = `menu-${item.href.slice(1)}`;
  return (
    <li
      className={`relative flex ${bar} ${state}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.href)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
    >
      <Link href={item.href} onClick={() => setOpen(null)} className="flex items-center text-nowrap pl-1.5 min-[86rem]:pl-2.5">{item.label}</Link>
      <button ref={button} type="button" aria-expanded={open} aria-controls={id} aria-label={`${item.label} menu`} onClick={() => setOpen(open ? null : item.href)} className="grid w-6 place-items-center max-[86rem]:w-5">
        <ChevronDown aria-hidden className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      <ul id={id} data-origin={end ? "top-right" : undefined} className={`t-dropdown absolute ${end ? "right-0" : "left-0"} top-full z-10 w-72 border-t-[3px] border-gold-500 bg-white py-2 shadow-xl ${open ? "is-open" : ""}`}>
        {item.children.map((c) => (
          <li key={c.href}><Link href={c.href} onClick={() => setOpen(null)} className="block px-5 py-2.5 font-medium text-ink hover:bg-navy-900 hover:text-white">{c.label}</Link></li>
        ))}
      </ul>
    </li>
  );
}

function SearchBox({ id, onDone, autoFocus }: { id: string; onDone?: () => void; autoFocus?: boolean }) {
  return (
    <form action="/search" role="search" className="flex" onSubmit={onDone}>
      <label htmlFor={id} className="sr-only">Search the website</label>
      <input id={id} name="q" type="search" required maxLength={100} placeholder="Search services, notices and documents" className="field rounded-r-none" ref={(el) => { if (el && autoFocus) el.focus(); }} />
      <button className="shrink-0 bg-navy-900 px-5 font-semibold text-white hover:bg-navy-800">Search</button>
    </form>
  );
}

function MobileItem({ item, active, close }: { item: NavItem; active: boolean; close: () => void }) {
  const [open, setOpen] = useState(false);
  if (!item.children) {
    return <li><Link href={item.href} onClick={close} aria-current={active ? "page" : undefined} className={`block border-l-4 py-3.5 pl-4 text-lg font-semibold ${active ? "border-gold-500" : "border-transparent"}`}>{item.label}</Link></li>;
  }
  return (
    <li className="t-acc" data-open={open}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`flex w-full items-center justify-between border-l-4 py-3.5 pl-4 pr-2 text-left text-lg font-semibold ${active ? "border-gold-500" : "border-transparent"}`}>
        {item.label}<ChevronDown aria-hidden className="t-acc-chevron size-5" />
      </button>
      <div className="t-acc-panel"><ul className="t-acc-panel-inner">
        {item.children.map((c) => <li key={c.href}><Link href={c.href} onClick={close} className="block py-2.5 pl-8 text-muted">{c.label}</Link></li>)}
        <li aria-hidden className="h-2" />
      </ul></div>
    </li>
  );
}

export function MainNav({ settings }: { settings: Record<string, string> }) {
  const pathname = usePathname();
  const section = activeSection(pathname);
  const [menu, setMenu] = useState<string | null>(null);
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const dismiss = useCallback((focus: boolean) => {
    if (focus && document.activeElement instanceof HTMLElement) {
      const owner = document.activeElement.closest("li")?.closest("ul[id^=menu-]")?.previousElementSibling;
      if (owner instanceof HTMLElement) owner.focus();
      else if (document.activeElement.closest("#site-search")) searchButton.current?.focus();
    }
    setMenu(null); setSearch(false);
  }, []);
  useDismiss(root, menu !== null || search, dismiss);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (mobile && !el.open) el.showModal();
    if (!mobile && el.open) el.close();
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [mobile]);
  const closeMobile = () => setMobile(false);

  return (
    <div ref={root} className="flex flex-1 items-stretch justify-end nav:justify-between nav:pl-[14.75rem] min-[86rem]:pl-[15.25rem]">
      <nav aria-label="Main" className="hidden nav:flex">
        <ul className="flex whitespace-nowrap text-[0.875rem] font-semibold text-ink min-[86rem]:text-[0.9375rem]">
          {navigation.map((item, i) => <DesktopItem key={item.href} item={item} end={i > navigation.length - 3} active={section === item.href} open={menu === item.href} setOpen={setMenu} />)}
        </ul>
      </nav>
      <div className="flex items-center gap-1">
        <button ref={searchButton} type="button" aria-expanded={search} aria-controls="site-search" aria-label="Search" onClick={() => { setMenu(null); setSearch(!search); }} className="grid size-11 place-items-center hover:text-gold-700">
          {search ? <X aria-hidden className="size-5" /> : <Search aria-hidden className="size-5" />}
        </button>
        <button type="button" onClick={() => setMobile(true)} aria-haspopup="dialog" className="flex h-11 items-center gap-2 pl-2 font-semibold nav:hidden"><Menu aria-hidden className="size-6" />Menu</button>
      </div>
      <div id="site-search" data-origin="top-right" className={`t-dropdown absolute inset-x-0 top-full border-t-[3px] border-gold-500 bg-white p-5 shadow-xl nav:left-auto nav:right-12 nav:w-[34rem] ${search ? "is-open" : ""}`}>
        <SearchBox id="header-search" autoFocus={search} onDone={() => setSearch(false)} />
      </div>

      <dialog ref={dialog} onClose={closeMobile} aria-label="Menu" className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-y-auto bg-white text-ink backdrop:bg-navy-950/60">
        <div className="sticky top-0 z-10 flex h-[4.5rem] items-center justify-between border-b border-line bg-white px-5">
          <span className="text-lg font-semibold">Menu</span>
          <button type="button" onClick={closeMobile} className="flex h-11 items-center gap-2 font-semibold"><X aria-hidden className="size-6" />Close</button>
        </div>
        <nav aria-label="Mobile"><ul className="divide-y divide-line border-b border-line pr-3">
          {navigation.map((item) => <MobileItem key={item.href} item={item} active={section === item.href} close={closeMobile} />)}
        </ul></nav>
        <div className="space-y-6 p-5">
          <SearchBox id="mobile-search" onDone={closeMobile} />
          <div>
            <p className="font-semibold">Emergency numbers</p>
            <ul className="mt-2 space-y-1">
              {[["Fire and emergency", settings.emergency_fire], ["Water faults", settings.emergency_water], ["Switchboard", settings.switchboard]].map(([label, n]) => (
                <li key={label}><a className="flex min-h-11 items-center justify-between border-b border-line" href={telHref(n)}><span>{label}</span><span className="tabular font-semibold">{n}</span></a></li>
              ))}
            </ul>
          </div>
          <DisplayOptions idPrefix="mobile" />
          <SocialLinks settings={settings} className="-ml-2" />
        </div>
      </dialog>
    </div>
  );
}
