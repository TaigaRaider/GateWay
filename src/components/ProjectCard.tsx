import Image from "next/image";
import Link from "next/link";
import { hasCaseStudy, type Project } from "@/content/site";

/** A project as a pressable card that opens its case study. */
export default function ProjectCard({ project: p, sizes }: { project: Project; sizes: string }) {
  return (
    <Link href={`/work/${p.slug}`} className="card proj" data-reveal>
      <div className="shot">
        <Image src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} sizes={sizes} />
      </div>
      <div className="body">
        <div className="meta"><span>{p.live ? "Live" : p.repo ? "Source on GitHub" : "In development"}</span>{p.year && <span>{p.year}</span>}</div>
        <h3>{p.title}</h3>
        <p className="soft">{p.summary}</p>
        <ul className="tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        <span className="more">{hasCaseStudy(p) ? "Read the case study" : "See the project"}</span>
      </div>
    </Link>
  );
}
