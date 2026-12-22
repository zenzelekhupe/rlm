"use client";

import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";

export type FieldErrors = Record<string, string>;

type FieldProps = { name: string; label: string; hint?: ReactNode; error?: string; optional?: boolean };
const describedBy = (name: string, hint: unknown, error?: string) => [hint ? `${name}-hint` : "", error ? `${name}-error` : ""].filter(Boolean).join(" ") || undefined;

export function Field({ name, label, hint, error, optional, children }: FieldProps & { children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block font-semibold">{label}{optional ? <span className="font-normal text-muted"> (optional)</span> : null}</label>
      {hint ? <p id={`${name}-hint`} className="mb-1.5 text-sm text-muted">{hint}</p> : null}
      {children}
      {error ? <p id={`${name}-error`} className="mt-1.5 text-sm font-semibold text-danger">{error}</p> : null}
    </div>
  );
}

export function TextField({ name, label, hint, error, optional, ...props }: FieldProps & Omit<ComponentProps<"input">, "name">) {
  return <Field {...{ name, label, hint, error, optional }}><input id={name} name={name} aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, hint, error)} aria-required={!optional} {...props} className={`field ${props.className ?? ""}`} /></Field>;
}
export function TextArea({ name, label, hint, error, optional, ...props }: FieldProps & Omit<ComponentProps<"textarea">, "name">) {
  return <Field {...{ name, label, hint, error, optional }}><textarea id={name} name={name} aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, hint, error)} aria-required={!optional} {...props} className={`field ${props.className ?? ""}`} /></Field>;
}
export function SelectField({ name, label, hint, error, optional, options, placeholder, ...props }: FieldProps & Omit<ComponentProps<"select">, "name"> & { options: [string, string][]; placeholder?: string }) {
  return (
    <Field {...{ name, label, hint, error, optional }}>
      <select id={name} name={name} aria-invalid={error ? true : undefined} aria-describedby={describedBy(name, hint, error)} aria-required={!optional} {...props} className={`field ${props.className ?? ""}`}>
        {placeholder !== undefined ? <option value="">{placeholder}</option> : null}
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </Field>
  );
}

/** Lists every problem and moves focus to the list, so nobody has to hunt for the red field. */
export function ErrorSummary({ errors, message }: { errors?: FieldErrors; message?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const entries = Object.entries(errors ?? {}).filter(([k]) => k !== "form");
  const top = message ?? errors?.form;
  const show = entries.length > 0 || Boolean(top);
  useEffect(() => { if (show) ref.current?.focus(); }, [show, errors, message]);
  if (!show) return null;
  return (
    <div ref={ref} role="alert" tabIndex={-1} className="border-l-4 border-danger bg-danger-soft px-5 py-4">
      <p className="font-semibold text-danger">{top ?? (entries.length === 1 ? "One answer needs attention" : `${entries.length} answers need attention`)}</p>
      {entries.length ? <ul className="mt-1.5 list-inside list-disc text-sm">{entries.map(([k, v]) => <li key={k}><a href={`#${k}`} className="underline underline-offset-2">{v}</a></li>)}</ul> : null}
    </div>
  );
}

/** Hidden from people, tempting to bots. `started` is filled in the browser. */
export function SpamTrap() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.value = String(Date.now()); }, []);
  return (
    <>
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <input ref={ref} type="hidden" name="started" defaultValue="" />
    </>
  );
}
