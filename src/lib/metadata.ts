import type { Metadata } from "next";
import { PERSON } from "@/content/site";

const SHARE_IMAGE = { url: "/share.png", width: 1200, height: 630, alt: PERSON.name };

/**
 * Metadata for one page. Next.js replaces `openGraph` and `twitter` whole rather than merging them,
 * so a page that sets only a title would be shared with the home page's title, text and picture.
 * Pass `image: null` when the route has its own `opengraph-image` file.
 */
export function pageMetadata({ title, description, path, image = SHARE_IMAGE }: {
  title: string;
  description: string;
  path: string;
  image?: typeof SHARE_IMAGE | null;
}): Metadata {
  const shared = { title, description, ...(image && { images: [image] }) };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_NG", siteName: PERSON.name, url: path, ...shared },
    twitter: { card: "summary_large_image", ...shared },
  };
}
