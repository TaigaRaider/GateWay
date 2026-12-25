import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SectionHead from "@/components/SectionHead";
import { PROCESS, PROJECTS, whatsappLink, type ServicePageContent } from "@/content/site";

export default function ServicePage({ page }: { page: ServicePageContent }) {
  const work = PROJECTS.filter((p) => p.tags.includes(page.tag));

  return (
    <>
      <section className="band">
        <div className="wrap">
          <h1 className="page-title">{page.heading}</h1>
          <p className="lede page-lede">{page.intro}</p>
          <div className="links">
            <a className="btn" href={whatsappLink(`Hi Timothy, ${page.ask}`)} target="_blank" rel="noopener noreferrer">WhatsApp me your idea</a>
            {work.length > 0 && <Link className="btn btn-plain" href="#examples">See examples</Link>}
          </div>
        </div>
      </section>

      <section aria-labelledby="included">
        <SectionHead id="included" title="What you get" note="Price on request" />
        <div className="band"><div className="wrap stories stories-flush">
          {page.included.map((x) => (
            <div key={x.title} data-reveal><h3>{x.title}</h3><p>{x.text}</p></div>
          ))}
        </div></div>
      </section>

      {/* Hidden until a project carries this page's tag */}
      {work.length > 0 && (
        <section aria-labelledby="examples">
          <SectionHead id="examples" title={page.workTitle} />
          <div className="band"><div className="wrap proj-grid">
            {work.map((p) => <ProjectCard key={p.slug} project={p} sizes="(max-width: 700px) 100vw, 380px" />)}
          </div></div>
        </section>
      )}

      <section aria-labelledby="process">
        <SectionHead id="process" title="How a project goes" />
        <div className="band"><div className="wrap">
          <ol className="steps">
            {PROCESS.map((s) => <li key={s.title} data-reveal><h3>{s.title}</h3><p>{s.desc}</p></li>)}
          </ol>
        </div></div>
      </section>

      <section aria-labelledby="choose">
        <SectionHead id="choose" title={page.choose.title} />
        <div className="band"><div className="wrap about-text">
          {page.choose.text.map((t) => <p key={t}>{t}</p>)}
          <p><Link href={page.choose.href}><b>{page.choose.link}</b></Link></p>
        </div></div>
      </section>
    </>
  );
}
