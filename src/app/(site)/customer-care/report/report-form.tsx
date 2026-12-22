"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { Building2, Check, CircleHelp, Copy, Droplets, ImagePlus, Lightbulb, LocateFixed, Recycle, TrafficCone, Trash2, Waves, X, Zap, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui";
import { ErrorSummary, SelectField, SpamTrap, TextArea, TextField, type FieldErrors } from "@/components/ui/form";
import { complaintCategories } from "@/lib/labels";
import { createPhotoUploads, submitComplaint } from "../actions";

const icons: Record<string, LucideIcon> = { water: Droplets, electricity: Zap, roads: TrafficCone, waste: Recycle, sewerage: Waves, streetlights: Lightbulb, illegal_dumping: Trash2, municipal_property: Building2, other: CircleHelp };
const wards = Array.from({ length: 45 }, (_, i) => [String(i + 1), `Ward ${i + 1}`] as [string, string]);

type Photo = { id: string; name: string; blob: Blob; preview: string; path?: string };

/** Shrinks a photo and drops its metadata, including where it was taken. */
async function preparePhoto(file: File): Promise<Photo> {
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("empty"))), "image/jpeg", 0.82));
  return { id: crypto.randomUUID(), name: file.name, blob, preview: URL.createObjectURL(blob) };
}

function Confirmation({ reference, onReset }: { reference: string; onReset: () => void }) {
  const [copied, setCopied] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); scrollTo({ top: 0 }); }, []);
  return (
    <div className="wrap mt-8"><div className="max-w-3xl border-l-4 border-success bg-success-soft p-7 sm:p-10">
      <h2 ref={heading} tabIndex={-1} className="text-3xl font-semibold leading-tight outline-none">Your report has been saved</h2>
      <p className="mt-5">Your reference number</p>
      <p className="mt-1 flex flex-wrap items-center gap-4"><strong data-testid="reference" className="tabular text-3xl font-semibold sm:text-4xl">{reference}</strong>
        <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(reference); setCopied(true); } catch { setCopied(false); } }} className="inline-flex min-h-11 items-center gap-2 border border-navy-900 bg-white px-4 font-semibold hover:bg-navy-900 hover:text-white">{copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}{copied ? "Copied" : "Copy"}</button></p>
      <p className="mt-6 max-w-xl">Write this number down or take a screenshot. It is not sent to you by SMS or email. You need it, together with your phone number, to follow the progress of your report.</p>
      <p className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3"><Link href={`/customer-care/track?reference=${reference}`} className="text-link">Track this report</Link><button type="button" onClick={onReset} className="text-link">Report another problem</button></p>
    </div></div>
  );
}

export function ReportForm({ category }: { category: string }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string>();
  const [reference, setReference] = useState<string>();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState<string>();
  const [place, setPlace] = useState<{ lat: string; lng: string } | null>(null);
  const [locating, setLocating] = useState<"idle" | "busy" | "failed">("idle");
  const [stage, setStage] = useState("");
  const [pending, start] = useTransition();
  const picker = useRef<HTMLInputElement>(null);

  if (reference) return <Confirmation reference={reference} onReset={() => { setReference(undefined); setPhotos([]); setPlace(null); }} />;

  async function addPhotos(files: FileList | null) {
    setPhotoError(undefined);
    const chosen = [...(files ?? [])];
    if (picker.current) picker.current.value = "";
    if (photos.length + chosen.length > 4) return setPhotoError("Add at most four photos.");
    for (const file of chosen) {
      try { const photo = await preparePhoto(file); setPhotos((p) => [...p, photo]); }
      catch { setPhotoError(`${file.name} is not a photo that can be opened. Use a JPG, PNG or WebP file.`); }
    }
  }
  function removePhoto(photo: Photo) { URL.revokeObjectURL(photo.preview); setPhotos((p) => p.filter((x) => x.id !== photo.id)); }

  function locate() {
    setLocating("busy");
    navigator.geolocation.getCurrentPosition(
      (p) => { setPlace({ lat: p.coords.latitude.toFixed(6), lng: p.coords.longitude.toFixed(6) }); setLocating("idle"); },
      () => setLocating("failed"), { enableHighAccuracy: true, timeout: 12000 });
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    start(async () => {
      setErrors({}); setMessage(undefined);
      try {
        const waiting = photos.filter((p) => !p.path);
        if (waiting.length) {
          setStage("Uploading photos");
          const { tickets, error } = await createPhotoUploads(waiting.map(() => "image/jpeg"));
          if (!tickets) { setMessage(error); return; }
          await Promise.all(waiting.map(async (photo, i) => {
            const res = await fetch(tickets[i].url, { method: "PUT", body: photo.blob, headers: { "content-type": "image/jpeg" } });
            if (!res.ok) throw new Error("upload");
            photo.path = tickets[i].path;
          }));
        }
        photos.forEach((p) => p.path && form.append("photos", p.path));
        setStage("Saving your report");
        const result = await submitComplaint(form);
        if (result.reference) setReference(result.reference);
        else { setErrors(result.errors ?? {}); setMessage(result.message); }
      } catch {
        setMessage("The connection was lost before your report was saved. Check your connection and send it again.");
      } finally { setStage(""); }
    });
  }

  return (
    <form onSubmit={submit} noValidate className="wrap relative mt-6 max-w-[58rem]! space-y-12">
      <ErrorSummary errors={errors} message={message} />
      <SpamTrap />
      <fieldset>
        <legend className="text-2xl font-semibold">What is the problem?</legend>
        {errors.category ? <p id="category-error" className="mt-2 font-semibold text-danger">{errors.category}</p> : null}
        <div id="category" className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Object.entries(complaintCategories).map(([value, label]) => {
            const Icon = icons[value];
            return <label key={value} className="flex cursor-pointer items-center gap-3 border border-[#8b95a3] px-4 py-4 font-semibold leading-tight transition-colors hover:border-navy-900 has-checked:border-navy-900 has-checked:bg-navy-900 has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-gold-500 max-sm:flex-col max-sm:items-start"><input type="radio" name="category" value={value} defaultChecked={value === category} className="sr-only" /><Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0" />{label}</label>;
          })}
        </div>
      </fieldset>
      <fieldset className="space-y-6">
        <legend className="mb-5 text-2xl font-semibold">Where is it?</legend>
        <TextField name="location" label="Street address or landmark" hint="For example: 12 Kgabo Street, Tlhabane, next to the clinic" error={errors.location} autoComplete="street-address" maxLength={300} />
        <div className="grid gap-6 sm:grid-cols-2">
          <SelectField name="ward_number" label="Ward" optional error={errors.ward_number} options={wards} placeholder="I do not know my ward" />
          <div className="self-end">
            <input type="hidden" name="latitude" value={place?.lat ?? ""} /><input type="hidden" name="longitude" value={place?.lng ?? ""} />
            {place ? <p className="flex min-h-[2.875rem] items-center justify-between gap-3 border border-success bg-success-soft px-4"><span className="flex items-center gap-2 font-semibold text-success"><Check aria-hidden className="size-4" />Location added</span><button type="button" onClick={() => setPlace(null)} className="font-semibold underline underline-offset-4">Remove</button></p>
              : <button type="button" onClick={locate} disabled={locating === "busy"} className="flex min-h-[2.875rem] w-full items-center justify-center gap-2 border border-navy-900 px-4 font-semibold hover:bg-navy-900 hover:text-white"><LocateFixed aria-hidden className="size-4" />{locating === "busy" ? "Finding your location" : "Add my current location"}</button>}
          </div>
        </div>
        {locating === "failed" ? <p role="status" className="text-sm text-muted">Your location could not be read. The street address is enough.</p> : null}
      </fieldset>
      <fieldset className="space-y-6">
        <legend className="mb-5 text-2xl font-semibold">Describe it</legend>
        <TextArea name="description" label="What is wrong?" hint="Say when it started and whether it is getting worse. Do not include ID or bank details." error={errors.description} maxLength={4000} rows={5} />
        <div>
          <p className="font-semibold">Photos <span className="font-normal text-muted">(optional, up to four)</span></p>
          <p className="text-sm text-muted">Take photos only if it is safe. Avoid people&rsquo;s faces and number plates.</p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {photos.map((p) => (
              // Local blob previews cannot go through the image optimiser.
              // eslint-disable-next-line @next/next/no-img-element
              <div key={p.id} className="relative"><img src={p.preview} alt={p.name} className="aspect-square w-full border border-line object-cover" /><button type="button" onClick={() => removePhoto(p)} aria-label={`Remove ${p.name}`} className="absolute right-0 top-0 grid size-11 place-items-center bg-navy-900 text-white hover:bg-danger"><X aria-hidden className="size-5" /></button></div>
            ))}
            {photos.length < 4 ? <label id="photos" className="grid aspect-square cursor-pointer place-items-center border-2 border-dashed border-[#8b95a3] p-3 text-center font-semibold hover:border-navy-900 has-focus-visible:outline-3 has-focus-visible:outline-gold-500"><span><ImagePlus aria-hidden strokeWidth={1.5} className="mx-auto mb-2 size-8 text-navy-800" />Add photos</span><input ref={picker} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => addPhotos(e.target.files)} /></label> : null}
          </div>
          {photoError || errors.photos ? <p role="alert" className="mt-2 text-sm font-semibold text-danger">{photoError ?? errors.photos}</p> : null}
        </div>
      </fieldset>
      <fieldset className="space-y-6">
        <legend className="mb-5 text-2xl font-semibold">Your contact details</legend>
        <div className="grid items-end gap-6 sm:grid-cols-2">
          <TextField name="contact_name" label="Name and surname" error={errors.contact_name} autoComplete="name" maxLength={120} />
          <TextField name="contact_phone" label="Phone number" hint="You need this number to track your report" error={errors.contact_phone} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
        </div>
        <TextField name="contact_email" label="Email address" optional error={errors.contact_email} type="email" autoComplete="email" maxLength={160} />
        <div>
          <label className="flex cursor-pointer items-start gap-3"><input id="consent" type="checkbox" name="consent" value="yes" aria-invalid={errors.consent ? true : undefined} className="mt-1 size-5 shrink-0 accent-navy-900" /><span>The municipality may use these details to handle this report. I have read the <Link href="/privacy-and-paia" target="_blank" className="text-link">privacy policy</Link>.</span></label>
          {errors.consent ? <p className="mt-1.5 text-sm font-semibold text-danger">{errors.consent}</p> : null}
        </div>
      </fieldset>
      <div className="border-t border-line pt-7"><Button disabled={pending} className="min-w-52 max-sm:w-full">{pending ? stage || "Sending" : "Send report"}</Button><span role="status" className="sr-only">{stage}</span></div>
    </form>
  );
}
