"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PERSON, whatsappLink } from "@/content/site";

const LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/voice", label: "Voice" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="mark" onClick={() => setOpen(false)}>
          <Image src="/images/logo-ato.png" alt="Adetunji Timothy Ojo, home" width={52} height={52} loading="eager" />
        </Link>
        <button
          type="button"
          className="btn menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main">
          <ul id="site-nav" className={open ? "nav open" : "nav"}>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
            {PERSON.cvUrl && (
              <li>
                <a href={PERSON.cvUrl} target="_blank" rel="noopener noreferrer">
                  CV
                </a>
              </li>
            )}
            <li>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                WhatsApp me
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
