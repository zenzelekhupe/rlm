"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { setStatus } from "@/lib/admin/actions";

/** Publish, archive or restore straight from the list. */
export function StatusActions({ resource, id, status, name }: { resource: string; id: string; status: string; name: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string>();
  const next = status === "published" ? "archived" : status === "archived" ? "draft" : "published";
  const label = { archived: "Archive", draft: "Move to drafts", published: "Publish" }[next];
  return (
    <>
      <button type="button" disabled={pending} aria-label={`${label}: ${name}`} onClick={() => start(async () => { const r = await setStatus(resource, id, next as "draft"); setError(r.message); router.refresh(); })} className="whitespace-nowrap font-semibold text-navy-800 underline decoration-gold-500 decoration-2 underline-offset-4 disabled:opacity-60">{pending ? "Saving…" : label}</button>
      {error ? <span role="alert" className="mt-1 block text-sm text-danger">{error}</span> : null}
    </>
  );
}
