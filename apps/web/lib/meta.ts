import type { Metadata } from "next";
export function pageMeta(
  title: string,
  path: string,
  description = "Open-source React components for Vietnamese applications.",
): Metadata {
  const origin = process.env.SITE_URL;
  return {
    title,
    description,
    openGraph: { title: title + " · vn/ui", description, type: "website" },
    ...(origin
      ? {
          alternates: {
            canonical: new URL(path.endsWith("/") ? path : path + "/", origin)
              .href,
          },
        }
      : {}),
  };
}
