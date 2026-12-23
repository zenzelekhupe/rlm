"use client";

import { useI18n } from "@/i18n/client";

const icons = {
  facebook: { label: "Facebook", path: "M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.4v3.2h2.8V21h3.3z" },
  x: { label: "X", path: "M17.7 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8L17.7 3zm-1.1 16.2h1.7L7.3 4.7H5.4l11.2 14.5z" },
  linkedin: { label: "LinkedIn", path: "M5.4 3.2a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM3.8 8.6H7V21H3.8V8.6zm5.2 0h3v1.7h.1c.4-.8 1.5-1.8 3.1-1.8 3.3 0 3.9 2.2 3.9 5V21h-3.2v-6.7c0-1.6 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9V8.6z" },
} as const;

export function SocialLinks({ settings, className }: { settings: Record<string, string>; className?: string }) {
  const { t, path } = useI18n();
  const links = (["facebook", "x", "linkedin"] as const).filter((k) => settings[`${k}_url`]?.startsWith("https://"));
  return (
    <ul className={`flex items-center ${className ?? ""}`}>
      {links.map((k) => (
        <li key={k}>
          <a href={settings[`${k}_url`]} target="_blank" rel="noreferrer" aria-label={`${icons[k].label} ${t("(opens in a new tab)")}`} className="grid size-9 place-items-center transition-colors hover:text-gold-400">
            <svg viewBox="0 0 24 24" className="size-[1.05rem] fill-current" aria-hidden><path d={icons[k].path} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
