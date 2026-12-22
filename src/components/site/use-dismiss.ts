"use client";

import { useEffect, type RefObject } from "react";

/** Closes a menu on Escape or when focus or a click moves outside it. */
export function useDismiss(ref: RefObject<HTMLElement | null>, open: boolean, close: (returnFocus: boolean) => void) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onOutside = (e: Event) => {
      if (ref.current && e.target instanceof Node && !ref.current.contains(e.target)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
    };
  }, [ref, open, close]);
}
