import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/** Full-page frame for signing in and changing a password. */
export function Gate({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-16">
        <Link href="/" className="inline-flex items-center gap-3 self-start"><Image src="/images/logo.png" alt="Rustenburg Local Municipality, back to the website" width={225} height={90} className="h-16 w-auto object-contain" /></Link>
        <div className="my-auto w-full max-w-md py-12">
          <h1 className="text-3xl font-semibold leading-tight">{title}</h1>
          {intro ? <p className="mt-2 text-muted">{intro}</p> : null}
          <div className="mt-8">{children}</div>
        </div>
      </div>
      <div className="relative hidden bg-navy-900 lg:block"><Image src="/images/municipal-offices.jpg" alt="" fill sizes="55vw" className="object-cover" priority /></div>
    </main>
  );
}
