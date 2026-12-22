"use client";

import { Button } from "@/components/ui";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <div className="border border-line bg-white p-8">
      <h1 className="text-2xl font-semibold">This page could not be loaded</h1>
      <p className="mt-2 text-muted">Your information has not been changed. Try again, or go back to the dashboard.</p>
      <Button className="mt-6" onClick={reset}>Try again</Button>
    </div>
  );
}
