import Image from "next/image";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import Stories from "@/components/Stories";
import { LEARNING, PERSON, ROLE_LINE, STACK, TIMELINE, whatsappLink } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About me, a software engineer in Abuja",
  description: `${PERSON.name} is a full-stack engineer and voice-over artist in ${PERSON.city}, studying Software Engineering at Nile University of Nigeria.`,
  path: "/about",
});

/** Tells Google this page is about the same person the rest of the site describes. */
const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: PERSON.name,
    alternateName: PERSON.alternateName,
    image: `${SITE_URL}/images/portrait.webp`,
    sameAs: [PERSON.github, PERSON.linkedin],
  },
};

export default function About() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="band">
        <div className="wrap about">
          <Image className="portrait" src="/images/portrait.webp" alt="Adetunji Timothy Ojo in a striped cap and a pinstriped top, looking into the camera" width={883} height={1104} sizes="(max-width: 860px) 90vw, 420px" priority />
          <div className="about-text">
            <h1 className="page-title">About {PERSON.name}</h1>
            <p className="quote-line">{ROLE_LINE}</p>
            <p>
              I build <Link href="/web-apps">web apps</Link> and <Link href="/mobile-apps">mobile apps</Link>, and
              I also work as a <Link href="/voice">voice-over artist</Link>.
            </p>
            <div className="links">
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
              <a className="btn btn-plain" href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="btn btn-plain" href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="story">
        <SectionHead id="story" title="My story" />
        <div className="band"><div className="wrap"><Stories flush /></div></div>
      </section>

      <section aria-labelledby="learning">
        <SectionHead id="learning" title="What I'm studying" />
        <div className="band"><div className="wrap stories stories-flush">
          {LEARNING.map((x) => <div key={x.title} data-reveal><h3>{x.title}</h3><p>{x.text}</p></div>)}
        </div></div>
      </section>

      <section aria-labelledby="path">
        <SectionHead id="path" title="So far" />
        <div className="band"><div className="wrap">
          <ol className="tl">
            {TIMELINE.map((t) => (
              <li key={t.period}><b>{t.period}</b><div><strong>{t.title}</strong><p>{t.note}</p></div></li>
            ))}
          </ol>
        </div></div>
      </section>

      <section aria-labelledby="stack">
        <SectionHead id="stack" title="Tools I use" />
        <div className="band"><div className="wrap stack">
          {STACK.map((g) => (
            <div key={g.group} data-reveal><h3>{g.group}</h3><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></div>
          ))}
        </div></div>
      </section>
    </>
  );
}
