import type { Metadata } from "next";
export const siteOrigin = process.env.SITE_URL || "https://vnui.vercel.app";
export function pageMeta(
  title: string,
  path: string,
  description = "Open-source React components for Vietnamese applications.",
): Metadata {
  return {
    title,
    description,
    openGraph: { title: title + " · vn/ui", description, type: "website" },
    alternates: {
      canonical: new URL(path.endsWith("/") ? path : path + "/", siteOrigin)
        .href,
    },
  };
}
