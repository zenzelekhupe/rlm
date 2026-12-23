import Link, { LabelledNav, T } from "@/i18n/client";
import { ChevronRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

const buttonStyles = {
  primary: "bg-navy-900 text-white hover:bg-navy-800",
  gold: "bg-gold-400 text-navy-950 hover:bg-white",
  outline: "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
  outlineLight: "border border-white/70 text-white hover:bg-white hover:text-navy-950",
  danger: "border border-danger text-danger hover:bg-danger hover:text-white",
} as const;
type Variant = keyof typeof buttonStyles;
const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xs px-6 py-2.5 text-center font-semibold leading-tight transition-colors duration-150 disabled:opacity-60";

export const buttonClass = (variant: Variant = "primary", extra?: string) => cx(buttonBase, buttonStyles[variant], extra);

export function LinkButton({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link {...props} className={buttonClass(variant, className as string)} />;
}
export function Button({ variant = "primary", className, ...props }: ComponentProps<"button"> & { variant?: Variant }) {
  return <button {...props} className={buttonClass(variant, className)} />;
}

export type Crumb = { label: string; href?: string };

export function PageHeader({ title, titleLang, intro, crumbs = [], children }: { title: string; titleLang?: string; intro?: ReactNode; crumbs?: Crumb[]; children?: ReactNode }) {
  return (
    <div className="relative bg-navy-900 text-white">
      <div className="wrap pb-20 pt-8 md:pb-28 md:pt-10">
        <LabelledNav label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-navy-200">
            <li><Link href="/" className="hover:text-white hover:underline"><T text="Home" /></Link></li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight aria-hidden className="size-3.5" />
                {c.href ? <Link href={c.href} className="hover:text-white hover:underline">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </LabelledNav>
        <h1 lang={titleLang} className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.12] sm:text-4xl md:text-5xl">{title}</h1>
        {intro ? <div className="mt-4 max-w-2xl text-lg leading-relaxed text-navy-100">{intro}</div> : null}
        {children}
      </div>
      <Arc />
    </div>
  );
}

/** White curve with a gold edge, taken from the arcs of the municipal logo. */
export function Arc({ fill = "#fff" }: { fill?: string }) {
  return (
    <svg className="arc -bottom-px" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden>
      <path d="M0 90V74C420 10 980 -8 1440 40V90Z" fill={fill} />
      <path d="M0 74C420 10 980 -8 1440 40" fill="none" stroke="#c8962e" strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function SectionTitle({ children, action, light }: { children: ReactNode; action?: { href: string; label: string }; light?: boolean }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
      <h2 className="text-2xl font-semibold leading-tight sm:text-3xl md:text-[2.25rem]">{children}</h2>
      {action ? <Link href={action.href} className={light ? "font-semibold text-white underline decoration-gold-400 decoration-2 underline-offset-[0.3em] hover:text-gold-400" : "text-link"}>{action.label}</Link> : null}
    </div>
  );
}

const tones = {
  neutral: "bg-mist text-ink", navy: "bg-navy-100 text-navy-900", gold: "bg-gold-100 text-gold-700",
  success: "bg-success-soft text-success", danger: "bg-danger-soft text-danger",
} as const;
export type Tone = keyof typeof tones;
export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cx("inline-flex items-center whitespace-nowrap rounded-xs px-2 py-0.5 text-[0.8125rem] font-semibold leading-snug", tones[tone])}>{children}</span>;
}
export const DemoBadge = () => <Badge tone="danger"><T text="Demonstration" /></Badge>;

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-l-4 border-gold-500 bg-mist px-6 py-8">
      <p className="text-lg font-semibold">{title}</p>
      {children ? <div className="mt-1 max-w-2xl text-muted">{children}</div> : null}
    </div>
  );
}

/** Plain text from the editor: blank lines split paragraphs, "## " starts a heading, "- " a list item. */
export function RichText({ text, className, lang }: { text: string; className?: string; lang?: string }) {
  const blocks = text.replace(/\r/g, "").split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div lang={lang} className={cx("prose-rlm", className)}>
      {blocks.map((block, i) => {
        if (block.startsWith("## ")) return <h2 key={i}>{block.slice(3)}</h2>;
        const lines = block.split("\n");
        if (lines.every((l) => l.startsWith("- "))) return <ul key={i}>{lines.map((l, n) => <li key={n}>{l.slice(2)}</li>)}</ul>;
        return <p key={i}>{lines.map((l, n) => <span key={n}>{n ? <br /> : null}{l}</span>)}</p>;
      })}
    </div>
  );
}

export function Pagination({ page, total, size, params, path }: { page: number; total: number; size: number; path: string; params: Record<string, string> }) {
  const pages = Math.ceil(total / size);
  if (pages <= 1) return null;
  const href = (n: number) => `${path}?${new URLSearchParams({ ...Object.fromEntries(Object.entries(params).filter(([, v]) => v)), page: String(n) })}`;
  return (
    <LabelledNav label="Pages" className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
      {page > 1 ? <Link className="text-link" href={href(page - 1)}><T text="Previous page" /></Link> : <span />}
      <span className="text-sm text-muted"><T text="Page {page} of {pages}" values={{ page, pages }} /></span>
      {page < pages ? <Link className="text-link" href={href(page + 1)}><T text="Next page" /></Link> : <span />}
    </LabelledNav>
  );
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.filter(([, v]) => v).map(([label, value]) => (
        <div key={label} className="grid gap-x-6 py-3 sm:grid-cols-[minmax(6.5rem,34%)_1fr]">
          <dt className="text-sm font-semibold text-muted sm:pt-0.5">{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
