"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();

  // Already on the home page: glide back to the top, since a plain link would look like it did nothing.
  const onLogo = (e: React.MouseEvent) => {
    setOpen(false);
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    window.history.replaceState(null, "", "/");
    window.scrollTo({ top: 0 });
  };

  // While the menu covers the page, keep the keyboard out of what is behind it.
  useEffect(() => {
    const behind = document.querySelectorAll<HTMLElement>("#main, .foot");
    const phone = window.matchMedia("(max-width: 860px)");
    const sync = () => {
      if (!phone.matches) setOpen(false);
      behind.forEach((el) => (el.inert = open && phone.matches));
    };
    sync();
    phone.addEventListener("change", sync);
    return () => {
      phone.removeEventListener("change", sync);
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-head">
      <div className="wrap">
        <Link href="/" className="mark" onClick={onLogo}>
          <Image src="/images/logo-box.png" alt="Adetunji Timothy Ojo, home" width={48} height={48} loading="eager" />
        </Link>
        <button
          type="button"
          className="btn menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-x" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main">
          <ul id="site-nav" className={open ? "nav open" : "nav"}>
            {LINKS.map((l, i) => (
              <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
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
