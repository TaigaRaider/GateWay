import { PERSON, whatsappLink } from "@/content/site";

/** Sticky bottom bar on phones. Body gets matching bottom padding in globals.css. */
export default function ActionBar() {
  return (
    <div className="bar" role="region" aria-label="Quick contact">
      <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
        WhatsApp me
      </a>
      <a className="btn btn-plain" href={`mailto:${PERSON.email}`}>
        Email me
      </a>
    </div>
  );
}
