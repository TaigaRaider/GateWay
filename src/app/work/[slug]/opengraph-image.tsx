import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import sharp from "sharp";
import { PROJECTS } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Screenshot of the project";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Cached so every picture is made during the build; the server that answers requests can't read `public`. */
async function render(img: string) {
  "use cache";
  cacheLife("max");
  const png = await sharp(await readFile(join(process.cwd(), "public", img)))
    .resize({ ...size, fit: "contain", background: "#0c0c0e" })
    .flatten({ background: "#0c0c0e" })
    .png()
    .toBuffer();
  return new Uint8Array(png);
}

/** The picture shown when a case study is shared: the project's own image, whole, on the site's background. */
export default async function ShareImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  return new Response(await render(p.img), { headers: { "Content-Type": contentType } });
}
