import type { NextConfig } from "next";

const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "http://127.0.0.1:54321");
const isLocalSupabase = supabaseUrl.hostname === "127.0.0.1" || supabaseUrl.hostname === "localhost";

const config: NextConfig = {
  poweredByHeader: false,
  agentRules: false,
  images: {
    remotePatterns: [new URL("/storage/v1/object/public/media/**", supabaseUrl)],
    // The image optimiser refuses private addresses unless told otherwise. Local Supabase only.
    dangerouslyAllowLocalIP: isLocalSupabase,
    formats: ["image/avif", "image/webp"],
  },
  // The Content-Security-Policy carries a per-request nonce, so it is set in src/proxy.ts.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), geolocation=(self)" },
      ],
    },
  ],
};

export default config;
