"use client";

import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export default function SiteMonitoring() {
  const path = usePathname();
  if (path === "/ramanama" || path.startsWith("/ramanama/")) return null;
  return <><Analytics /><SpeedInsights /></>;
}
