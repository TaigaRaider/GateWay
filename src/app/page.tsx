import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import {
  PERSON, PROCESS, PROJECTS, PROOF, ROLE_LINE, SERVICES, STACK, TESTIMONIALS, TIMELINE, whatsappLink,
} from "@/content/site";

function Head({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="head">
      <div className="wrap">
        <h2 id={id}>{title}</h2>
        {note && <span>{note}</span>}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="band hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div>
            {PERSON.available && (
              <p className="status" data-enter style={{ "--d": 0 } as React.CSSProperties}><i aria-hidden /> Taking new projects</p>
            )}
            <p className="who" data-enter style={{ "--d": 1 } as React.CSSProperties}>{PERSON.name} · {PERSON.role}, {PERSON.city}</p>
            <h1 id="hero-title" data-enter style={{ "--d": 2 } as React.CSSProperties}>From problem to peace.</h1>
            <p className="lede" data-enter style={{ marginTop: "var(--s3)", "--d": 3 } as React.CSSProperties}>
              Tell me what&apos;s frustrating you. I&apos;ll pin it down as clear requirements, model it, then build the
              software that fixes it: interface, API and database.
            </p>
            <div className="acts" data-enter style={{ "--d": 4 } as React.CSSProperties}>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp me your problem
              </a>
              <Link className="btn btn-plain" href="#work">See the work</Link>
            </div>
          </div>
          <div className="pp" aria-label="How a project moves" data-enter style={{ "--d": 5 } as React.CSSProperties}>
            <div><b>Problem</b><p>Scattered notes, a manual process, a tool nobody trusts.</p></div>
            <span className="arrow" aria-hidden>→</span>
            <div><b>Peace</b><p>One working system, modelled on paper first, shipped and handed over.</p></div>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <section className="proof" aria-label="Background">
        {PROOF.map((p) => (
          <div key={p.big}><b>{p.big}</b><span>{p.small}</span></div>
        ))}
      </section>

      {/* Work */}
      <section aria-labelledby="work">
        <Head id="work" title="Selected work" note={`${PROJECTS.length} projects`} />
        <div className="band"><div className="wrap">
          <div className="work">
            {PROJECTS.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="card proj" data-reveal>
                <div className="shot">
                  <Image src={p.img} alt={`Screenshot of ${p.title}`} width={p.imgW} height={p.imgH} sizes="(max-width: 960px) 100vw, 50vw" />
                </div>
                <div className="body">
                  <div className="meta"><span>{p.live ? "Live" : "Source on GitHub"}</span>{p.year && <span>{p.year}</span>}</div>
                  <h3>{p.title}</h3>
                  <p className="soft">{p.summary}</p>
                  <ul className="tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <span className="more">Read the case study</span>
                </div>
              </Link>
            ))}
          </div>
        </div></div>
      </section>

      {/* Services */}
      <section aria-labelledby="services">
        <Head id="services" title="What I can do for you" note="Prices on request" />
        <div className="band"><div className="wrap">
          <div className="svc">
            {SERVICES.map((s) => (
              <article key={s.title} data-reveal>
                <h3>{s.title}</h3>
                <p className="soft">{s.desc}</p>
                <p className="price">Price on request</p>
                {s.href ? (
                  <Link href={s.href}>Hear the voice work</Link>
                ) : (
                  <a href={whatsappLink(`Hi Timothy, ${s.ask}`)} target="_blank" rel="noopener noreferrer">Ask about this on WhatsApp</a>
                )}
              </article>
            ))}
          </div>
        </div></div>
      </section>

      {/* Process */}
      <section aria-labelledby="process">
        <Head id="process" title="How a project goes" />
        <div className="band"><div className="wrap">
          <ol className="steps">
            {PROCESS.map((s) => (
              <li key={s.title} data-reveal><h3>{s.title}</h3><p>{s.desc}</p></li>
            ))}
          </ol>
        </div></div>
      </section>

      {/* About */}
      <section aria-labelledby="about">
        <Head id="about" title="About me" />
        <div className="band"><div className="wrap about">
          <div>
            <p className="quote-line">{ROLE_LINE}</p>
            <p className="soft" style={{ marginTop: "var(--s3)" }}>
              I&apos;m a Software Engineering student at Nile University of Nigeria and a freelance engineer in Abuja.
              I start every job on paper, because most bugs are cheaper to fix as a box on a diagram than as a line of code.
            </p>
          </div>
          <ol className="tl" aria-label="Timeline">
            {TIMELINE.map((t) => (
              <li key={t.period} data-reveal><b>{t.period}</b><div><strong>{t.title}</strong><p>{t.note}</p></div></li>
            ))}
          </ol>
        </div></div>
      </section>

      {/* Stack */}
      <section aria-labelledby="stack">
        <Head id="stack" title="Tools I use" />
        <div className="band"><div className="wrap stack">
          {STACK.map((g) => (
            <div key={g.group} data-reveal>
              <h3>{g.group}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div></div>
      </section>

      {/* Testimonials: hidden until real quotes are added in content/site.ts */}
      {TESTIMONIALS.length > 0 && (
        <section aria-labelledby="said">
          <Head id="said" title="What people say" />
          <div className="band"><div className="wrap quotes">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card" data-reveal>
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>{t.name}, {t.role}</figcaption>
              </figure>
            ))}
          </div></div>
        </section>
      )}

      {/* Contact */}
      <section aria-labelledby="contact">
        <Head id="contact" title="Bring me the problem" />
        <div className="band" style={{ borderBottom: "var(--rule) solid var(--ink)" }}><div className="wrap contact">
          <div>
            <p className="lede">The fastest way is WhatsApp. Describe what&apos;s going wrong in a few lines and I&apos;ll tell you how I&apos;d approach it and what it would take.</p>
            <div className="direct">
              <a className="card" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><b>{PERSON.whatsappDisplay}</b></a>
              <a className="card" href={`mailto:${PERSON.email}`}><span>Email</span><b>{PERSON.email}</b></a>
            </div>
          </div>
          <ContactForm />
        </div></div>
      </section>
    </>
  );
}
