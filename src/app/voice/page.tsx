import type { Metadata } from "next";
import Todo from "@/components/Todo";
import { PERSON, VOICE, whatsappLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Voice-over and voice acting",
  description: `${PERSON.name}: voice-over artist and voice actor in ${PERSON.city}, Nigeria.`,
  alternates: { canonical: "/voice" },
};

export default function Voice() {
  return (
    <section className="band">
      <div className="wrap">
        <h1 style={{ fontSize: "var(--t-xl)" }}>Voice-over and voice acting</h1>
        <p className="lede" style={{ marginTop: "var(--s2)" }}>{VOICE.intro}</p>

        <div className="cs" style={{ marginTop: "var(--s5)" }}>
          <div className="reels">
            <h2 style={{ fontSize: "var(--t-lg)" }}>Demo reels</h2>
            {VOICE.reels.length > 0 ? (
              VOICE.reels.map((r) => (
                <figure key={r.src} className="card">
                  <figcaption><strong>{r.title}</strong></figcaption>
                  <audio controls preload="none" src={r.src}>
                    <a href={r.src}>Download {r.title}</a>
                  </audio>
                </figure>
              ))
            ) : (
              <Todo>Demo reels as MP3 files (for example: commercial, character, narration).</Todo>
            )}
          </div>
          <dl>
            <div>
              <dt>What I voice</dt>
              <dd>
                {VOICE.kinds ? (
                  <ul className="tags" style={{ marginTop: "var(--s1)" }}>{VOICE.kinds.map((k) => <li key={k}>{k}</li>)}</ul>
                ) : (
                  <Todo>The kinds of voice work you take: ads, animation, narration, games, IVR.</Todo>
                )}
              </dd>
            </div>
            <div>
              <dt>Range</dt>
              <dd>{VOICE.range ? <p>{VOICE.range}</p> : <Todo>Accents and languages you work in.</Todo>}</dd>
            </div>
            <div>
              <dt>Rates</dt>
              <dd><p>On request, depending on length and usage.</p></dd>
            </div>
          </dl>
        </div>

        <p style={{ marginTop: "var(--s6)" }}>
          <a className="btn" href={whatsappLink("Hi Timothy, I'd like to book you for a voice-over.")} target="_blank" rel="noopener noreferrer">
            Book a voice session on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
