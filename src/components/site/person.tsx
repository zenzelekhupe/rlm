import Image from "next/image";
import type { Tables } from "@/lib/database.types";
import { mediaUrl } from "@/lib/content";
import { telHref } from "@/lib/format";
import { Badge } from "@/components/ui";

type Leader = Tables<"leaders">;
const initials = (name: string) => name.replace(/^(Cllr|Adv|Mr|Ms|Mrs|Dr)\.?\s+/i, "").split(/\s+/).filter((_, i, a) => i === 0 || i === a.length - 1).map((w) => w[0]).join("");

/** Shows initials until the municipality supplies an official portrait. */
export function Portrait({ leader, className }: { leader: Leader; className?: string }) {
  if (leader.image_path) return <Image src={mediaUrl(leader.image_path)!} alt={leader.full_name} width={480} height={560} className={`object-cover ${className ?? ""}`} />;
  return <div aria-hidden className={`grid place-items-center bg-navy-100 text-4xl font-semibold text-navy-800 ${className ?? ""}`}>{initials(leader.full_name)}</div>;
}

export function ContactLines({ leader: l }: { leader: Leader }) {
  if (!l.phone && !l.email) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
      {l.phone ? <a href={telHref(l.phone)} className="tabular text-link">{l.phone}</a> : null}
      {l.email ? <a href={`mailto:${l.email}`} className="text-link break-all">{l.email}</a> : null}
    </p>
  );
}
export const ConfirmBadge = ({ show }: { show: boolean }) => (show ? <Badge tone="gold">Spelling to be confirmed</Badge> : null);
