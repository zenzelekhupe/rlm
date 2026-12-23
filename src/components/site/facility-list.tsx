import Image from "next/image";
import { ConfirmNote } from "@/components/site/content-blocks";
import { Badge, cx } from "@/components/ui";
import { directionsTo, facilityPositions } from "@/content/places";
import { mediaUrl } from "@/lib/content";
import type { Tables } from "@/lib/database.types";
import { telHref } from "@/lib/format";
import { facilityStatuses } from "@/lib/labels";
import { getI18n } from "@/i18n/server";

const tones = { open: "success", limited: "gold", closed: "danger", unknown: "neutral" } as const;

export async function FacilityList({ facilities, className }: { facilities: Tables<"facilities">[]; className?: string }) {
  const { t, content } = await getI18n();
  return (
    <ul className={cx("grid gap-x-12 border-t-2 border-navy-900 md:grid-cols-2", className)}>
      {facilities.map((f) => (
        <li key={f.id} className="border-b border-line py-6">
          {f.image_path ? <Image src={mediaUrl(f.image_path)!} alt={f.image_alt ?? ""} width={640} height={400} sizes="(min-width: 768px) 45vw, 100vw" className="mb-4 aspect-16/10 w-full object-cover" /> : null}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1"><h3 className="text-xl font-semibold leading-snug">{f.name}</h3>{f.facility_status !== "open" ? <Badge tone={tones[f.facility_status as keyof typeof tones] ?? "neutral"}>{t(facilityStatuses[f.facility_status] ?? f.facility_status)}</Badge> : null}</div>
          {f.address || f.area ? <p className="mt-0.5 text-muted">{content(f.address) || f.area}{f.address && f.area && !f.address.includes(f.area) ? <span className="block">{f.area}</span> : null}</p> : null}
          {f.description ? <p className="mt-2">{f.description}</p> : null}
          {f.features.length ? <p className="mt-1.5 text-sm text-muted">{f.features.join(", ")}</p> : null}
          {f.hours ? <p className="mt-2"><span className="font-semibold">{t("Hours:")}{" "}</span>{f.hours}</p> : null}
          <p className="mt-2 flex flex-wrap gap-x-6 gap-y-1">{f.phone ? <a href={telHref(f.phone)} className="tabular text-link">{f.phone}</a> : null}{f.email ? <a href={`mailto:${f.email}`} className="text-link break-all">{f.email}</a> : null}{f.address ? <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${f.name}, ${f.address}, Rustenburg`)}`} target="_blank" rel="noreferrer" className="text-link">{t("Map")}<span className="sr-only">: {f.name} {t("(opens in a new tab)")}</span></a> : null}{facilityPositions[f.name] ? <a href={directionsTo(facilityPositions[f.name])} target="_blank" rel="noreferrer" className="text-link">{t("Get directions")}<span className="sr-only">: {f.name} {t("(opens in a new tab)")}</span></a> : null}</p>
          {f.needs_confirmation ? <ConfirmNote>{f.confirmation_note}</ConfirmNote> : null}
        </li>
      ))}
    </ul>
  );
}
