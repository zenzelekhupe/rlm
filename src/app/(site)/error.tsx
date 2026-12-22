"use client";
import { useEffect } from "react";
import { Button, PageHeader } from "@/components/ui";
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <><PageHeader title="This page could not be loaded" intro="The information is temporarily unavailable. For urgent matters, phone the switchboard on 014 590 3111." /><div className="wrap mt-6"><Button onClick={reset}>Try again</Button>{error.digest ? <p className="mt-4 text-sm text-muted">Error reference: {error.digest}</p> : null}</div></>;
}
