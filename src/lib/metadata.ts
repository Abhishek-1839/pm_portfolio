import type { Metadata } from "next";
import { profile, site } from "./content";

/** Title, description, canonical URL, Open Graph and Twitter tags for one page. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const image = { url: "/og.png", width: 1200, height: 630, alt: `${profile.name}, ${profile.title}` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type, siteName: profile.name, locale: site.locale, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
