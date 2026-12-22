import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Todo from "@/components/Todo";
import { PROJECTS, whatsappLink } from "@/content/site";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}` } };
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();

  const rows: [string, string | null | undefined, string][] = [
    ["The problem", p.problem, "What was frustrating, and for whom?"],
    ["My role", p.role, "What did you do yourself: requirements, UML, frontend, backend, database?"],
    ["What I built", p.built, "The key parts and one decision you'd defend."],
    ["The result", p.result, "One real outcome: users, time saved, a grade, client feedback."],
  ];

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
            <dl style={{ marginTop: "var(--s5)" }}>
              {rows.filter(([, value]) => value !== undefined).map(([label, value, hint]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value ? <p>{value}</p> : <Todo>{hint}</Todo>}</dd>
                </div>
              ))}
            </dl>
            <div className="links">
              {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Open the live site</a>}
              <a className="btn btn-plain" href={p.repo} target="_blank" rel="noopener noreferrer">View the code</a>
            </div>
          </div>
          <div className="card" style={{ overflow: "hidden" }}>
            <Image src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} sizes="(max-width: 960px) 100vw, 45vw" priority />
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
