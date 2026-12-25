import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

// Unknown addresses are settled before the response starts, so they return a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.seoTitle ?? p.title, description: p.summary, path: `/work/${p.slug}`, image: null });
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();

  const rows = [
    ["The problem", p.problem],
    ["My role", p.role],
    ["What I built", p.built],
    ["The result", p.result],
  ].filter(([, text]) => text);

  return (
    <article className="band">
      <div className="wrap">
        <Link href="/#work" className="back">← All work</Link>
        <div className="cs">
          <div>
            <h1 style={{ fontSize: "var(--t-xl)" }}>{p.title}</h1>
            <p className="lede" style={{ marginTop: "var(--s2)" }}>{p.summary}</p>
            <ul className="tags" aria-label="Built with" style={{ marginTop: "var(--s3)" }}>
              {p.tags.map((t) => <li key={t}>{t}</li>)}
              {p.year && <li>{p.year}</li>}
            </ul>
            {rows.length > 0 && (
              <dl style={{ marginTop: "var(--s5)" }}>
                {rows.map(([label, text]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd><p>{text}</p></dd>
                  </div>
                ))}
              </dl>
            )}
            {(p.live || p.repo) && <div className="links">
              {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Open the live site</a>}
              {p.repo && <a className="btn btn-plain" href={p.repo} target="_blank" rel="noopener noreferrer">View the code</a>}
            </div>}
            {p.liveNote && <p className="soft" style={{ marginTop: "var(--s2)" }}>{p.liveNote}</p>}
          </div>
          <div>
            <div className="card" style={{ overflow: "hidden" }}>
              <Image src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} sizes="(max-width: 960px) 100vw, 45vw" priority />
            </div>
            {p.more && (
              <figure style={{ marginTop: "var(--s4)" }}>
                <div className="card" style={{ overflow: "hidden" }}>
                  <Image src={p.more.img} alt={p.more.imgAlt} width={p.more.imgW} height={p.more.imgH} sizes="(max-width: 960px) 100vw, 45vw" />
                </div>
                <figcaption className="soft" style={{ marginTop: "var(--s2)" }}>{p.more.caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
        <p style={{ marginTop: "var(--s6)" }}>
          <a className="btn" href={whatsappLink(`Hi Timothy, I saw ${p.title} and I have a similar problem.`)} target="_blank" rel="noopener noreferrer">
            Have a problem like this? WhatsApp me
          </a>
        </p>
      </div>
    </article>
  );
}
