import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import HearMe from "@/components/HearMe";
import ProblemToPeace from "@/components/ProblemToPeace";
import {
  hasCaseStudy, PERSON, PROCESS, PROJECTS, PROOF, ROLE_LINE, SERVICES, STACK, TESTIMONIALS, TIMELINE, whatsappLink,
} from "@/content/site";
import { SITE_URL } from "@/lib/site";

const FEATURED = PROJECTS.find((p) => p.featured);

/** Google reads the site name shown in search results from this, on the home page only. */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: PERSON.name,
  alternateName: PERSON.alternateName,
  url: `${SITE_URL}/`,
};

function Head({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div className="head" data-reveal="wipe">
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Hero */}
      <section className="band hero hero-full" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="top" data-enter style={{ "--d": 0 } as React.CSSProperties}>
            <p className="who">{PERSON.name}, {PERSON.role.toLowerCase()} in {PERSON.city}</p>
            {PERSON.available && <p className="status"><i aria-hidden /> Taking new projects</p>}
          </div>
          <h1 id="hero-title" data-enter style={{ "--d": 1 } as React.CSSProperties}>
            <span>From </span><span>problem </span><span>to <b>peace.</b></span>
          </h1>
          <div className="foot-row" data-enter style={{ "--d": 2 } as React.CSSProperties}>
            <p className="lede">
              Tell me what&apos;s frustrating you. I&apos;ll pin it down as clear requirements, model it, then build the
              web or mobile app that fixes it: interface, API and database.
            </p>
            <div className="acts">
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp me your problem
              </a>
              <Link className="btn btn-plain" href="#work">See the work</Link>
            </div>
          </div>
        </div>
      </section>

      <ProblemToPeace />

      {/* Proof strip */}
      <section className="proof" aria-label="Background">
        {PROOF.map((p) => (
          <div key={p.big}><b>{p.big}</b><span>{p.small}</span></div>
        ))}
      </section>

      {/* Work: one project at full width, the rest in an uneven grid */}
      <section className="works" aria-labelledby="work">
        <div className="wrap"><h2 id="work">Selected work</h2></div>
        {FEATURED && (
          <Link href={`/work/${FEATURED.slug}`} className="feat">
            <div className="feat-shots" data-reveal="drop">
              <Image className="feat-main" src={FEATURED.img} alt={FEATURED.imgAlt} width={FEATURED.imgW} height={FEATURED.imgH} sizes="100vw" />
              {FEATURED.phoneImg && (
                <Image className="feat-phone" src={FEATURED.phoneImg} alt={`${FEATURED.title} on a phone`} width={780} height={1688} sizes="(max-width: 760px) 34vw, 20vw" />
              )}
            </div>
            <div className="feat-text">
              <h3>{FEATURED.title}</h3>
              <div>
                <p>{FEATURED.summary}</p>
                <ul className="tags" aria-label="Built with">{FEATURED.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="more">Read the case study</span>
              </div>
            </div>
          </Link>
        )}
        <div className="wrap work-rest">
          {PROJECTS.filter((p) => p !== FEATURED).map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="card proj" data-reveal>
              <div className="shot">
                <Image src={p.img} alt={p.imgAlt} width={p.imgW} height={p.imgH} sizes="(max-width: 860px) 100vw, 60vw" />
              </div>
              <div className="body">
                <div className="meta"><span>{p.live ? "Live" : p.repo ? "Source on GitHub" : "In development"}</span>{p.year && <span>{p.year}</span>}</div>
                <h3>{p.title}</h3>
                <p className="soft">{p.summary}</p>
                <ul className="tags" aria-label="Built with">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <span className="more">{hasCaseStudy(p) ? "Read the case study" : "See the project"}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <HearMe />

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
        <div className="band"><div className="wrap">
          <div className="about">
            <Image className="portrait" data-reveal="drop" src="/images/portrait.webp" alt="Adetunji Timothy Ojo in a striped cap and a pinstriped top, looking into the camera" width={883} height={1104} sizes="(max-width: 860px) 90vw, 420px" />
            <div className="about-text">
              <p className="quote-line">{ROLE_LINE}</p>
              <p className="soft">
                I&apos;m a Software Engineering student at Nile University of Nigeria and a freelance engineer in Abuja.
                I start every job on paper, because most bugs are cheaper to fix as a box on a diagram than as a line of code.
              </p>
              <p>
                I&apos;m proactive, creative, motivated, disciplined and, last but not least, solution-oriented.
                I&apos;m a disciple of Christ, and I disciple others in His light.
              </p>
            </div>
          </div>

          <div className="stories">
            <div data-reveal>
              <h3>Why software?</h3>
              <p>
                I love to imagine, to ponder and to think, and I also love tech. Ever since I was young, I&apos;ve watched
                phone reviews and teardowns. Software is just the starting point: I apply my understanding of programming
                languages and computer logic to engineer solutions to everyday problems, and even niche needs, on my
                journey into true full-stack engineering.
              </p>
            </div>
            <div data-reveal>
              <h3>Why voice acting?</h3>
              <p>
                My love for imagining meant I loved playing with my toys. The joy of giving each one its own voice and
                character made me love voice acting. It may sound childish, but I&apos;ve started to embrace that my voice
                is a gift from God, and I&apos;m not about to bury my talent.
              </p>
            </div>
            <div data-reveal>
              <h3>Beyond work</h3>
              <p>
                You&apos;d think a developer would have no life outside designing, coding and debugging. Well, I break
                chains. I love racing, art, perfumery and photography, especially cloud photography. I love worshipping
                my God, Yahweh (<bdi lang="he" dir="rtl">יהוה</bdi>), and spending quality time with my friends.
              </p>
            </div>
          </div>

          <ol className="tl" aria-label="Timeline">
            {TIMELINE.map((t) => (
              <li key={t.period} data-reveal><b>{t.period}</b><div><strong>{t.title}</strong><p>{t.note}</p></div></li>
            ))}
          </ol>

          <p className="shalom"><span>Let&apos;s make peace out of your problem. Shalom.</span></p>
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
