"use client";

import { useRef, useState, useTransition } from "react";
import { smallButton, smallDanger } from "@/components/admin/bits";
import type { ActionResult } from "@/lib/admin/actions";

/** Button that asks first, in a real dialog, before something that cannot be undone. */
export function ConfirmButton({ label, title, text, confirm, action, className = smallDanger }: { label: string; title: string; text: string; confirm: string; action: () => Promise<ActionResult | void>; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [error, setError] = useState<string>();
  const [pending, start] = useTransition();
  return (
    <>
      <button type="button" className={className} onClick={() => { setError(undefined); dialog.current?.showModal(); }}>{label}</button>
      <dialog ref={dialog} aria-label={title} className="m-auto w-[min(30rem,calc(100vw-2rem))] whitespace-normal border-t-4 border-gold-500 bg-white p-7 text-left text-base text-ink shadow-xl backdrop:bg-navy-950/60">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-2 text-muted">{text}</p>
        {error ? <p role="alert" className="mt-3 font-semibold text-danger">{error}</p> : null}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" autoFocus className={smallButton} onClick={() => dialog.current?.close()}>Keep it</button>
          <button type="button" disabled={pending} className={smallDanger} onClick={() => start(async () => { const r = await action(); if (r?.message) setError(r.message); else dialog.current?.close(); })}>{pending ? "Please wait…" : confirm}</button>
        </div>
      </dialog>
    </>
  );
}
