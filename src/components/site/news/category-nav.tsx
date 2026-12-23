import Link from "@/i18n/link";
import { LabelledNav, T } from "@/i18n/client";
import { cx } from "@/components/ui";
import { msg } from "@/i18n/translate";
import { newsCategories } from "@/lib/labels";

export const chipClass = (active: boolean) => cx(
  "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap border px-4 text-[0.9375rem] font-semibold leading-tight transition-colors",
  active ? "border-navy-900 bg-navy-900 text-white" : "border-[#c9cfd8] bg-white text-navy-900 hover:border-navy-900 hover:bg-navy-100",
);

/** One row that slides sideways on a phone and wraps on wider screens. */
export const chipRow = "-mx-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0";

/** Category links on the news page, so that every category has its own address. */
export function CategoryNav({ active }: { active: string }) {
  return (
    <LabelledNav label="News categories">
      <ul className={chipRow}>
        {[{ key: "", label: msg("All News") }, ...newsCategories].map((c) => (
          <li key={c.key}><Link href={c.key ? `/news?topic=${c.key}` : "/news"} aria-current={active === c.key ? "page" : undefined} className={chipClass(active === c.key)}><T text={c.label} /></Link></li>
        ))}
      </ul>
    </LabelledNav>
  );
}
