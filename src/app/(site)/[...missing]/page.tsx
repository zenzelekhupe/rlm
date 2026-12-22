import { notFound } from "next/navigation";
/** Sends unknown addresses to the styled "not found" page inside the site layout. */
export default function Missing() { notFound(); }
