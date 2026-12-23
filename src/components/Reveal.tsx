"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds `in` to every [data-reveal] element as it scrolls into view. Runs again on each page, as this lives in the layout. */
export default function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        // Things that arrive together land one after another.
        entries.filter((e) => e.isIntersecting).forEach((e, i) => {
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${i * 80}ms`;
          el.classList.add("in");
          io.unobserve(el);
          setTimeout(() => (el.style.transitionDelay = ""), 900 + i * 80);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
