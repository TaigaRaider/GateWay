import Link from "next/link";
import { PERSON, whatsappLink } from "@/content/site";
import YearLabel from "./YearLabel";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <b>{PERSON.name}</b>
          <p className="soft">
            {PERSON.role}, {PERSON.city}, Nigeria. Problem in, peace out.
          </p>
        </div>
        <div>
          <b>Contact</b>
          <ul>
            <li><a href={`mailto:${PERSON.email}`}>{PERSON.email}</a></li>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {PERSON.whatsappDisplay}</a></li>
          </ul>
        </div>
        <div>
          <b>Elsewhere</b>
          <ul>
            <li><a href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            {PERSON.cvUrl && <li><a href={PERSON.cvUrl} target="_blank" rel="noopener noreferrer">CV (PDF)</a></li>}
          </ul>
        </div>
        <div>
          <b>Pages</b>
          <ul>
            <li><Link href="/#work">Work</Link></li>
            <li><Link href="/web-apps">Web apps</Link></li>
            <li><Link href="/mobile-apps">Mobile apps</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/voice">Voice</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </div>
        <p className="fine"><YearLabel /> {PERSON.name}</p>
      </div>
    </footer>
  );
}
