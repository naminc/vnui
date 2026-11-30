import type { MetadataRoute } from "next";
import { catalog } from "@/lib/catalog";
import { siteOrigin } from "@/lib/meta";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const docs = [
    "",
    "/installation",
    "/cli",
    "/components",
    ...catalog.map((r) => "/components/" + r[0]),
  ];
  return [
    "/",
    "/playground/",
    "/changelog/",
    ...["/docs", "/vi/docs"].flatMap((d) => docs.map((x) => d + x + "/")),
  ].map((p) => ({ url: new URL(p, siteOrigin).href }));
}
