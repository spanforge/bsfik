import { randomUUID } from "node:crypto";

const development = process.env.NODE_ENV === "development";
const policy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (development ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "connect-src 'self'" + (development ? " ws:" : ""),
  "media-src 'self' blob: https://www.sanatan.org https://divinechants.org https://sairhythms.sathyasai.org https://d1qsxla1p9s5sy.cloudfront.net https://wahiduddin.net",
  "frame-src https://www.youtube-nocookie.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_RAMA_BUILD: development ? "local-dev" : randomUUID(),
    NEXT_PUBLIC_RAMA_EDITORIAL_PREVIEW: development || process.env.RAMA_EDITORIAL_PREVIEW === "1" ? "1" : "0",
  },
  async headers() {
    return [
      { source: "/ramanama/:path*", headers: [
        { key: "Content-Security-Policy", value: policy },
        { key: "Referrer-Policy", value: "same-origin" },
      ] },
      { source: "/ramanama/sw.js", headers: [
        { key: "Service-Worker-Allowed", value: "/ramanama" },
        { key: "Cache-Control", value: "no-cache" },
      ] },
    ];
  },
};

export default nextConfig;



