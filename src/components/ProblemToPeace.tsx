"use client";

import { useEffect, useRef } from "react";
import { TALL, WIDE, fade, paidFill, pathAt, sceneAt, strokes, type Layout } from "@/lib/tangle";

const STEPS = [
  { title: "Problem", text: "Orders in a chat, payments on paper, and nobody sure what's left in stock." },
  { title: "Model", text: "I name every part and draw how they connect. You check it before I build it." },
  { title: "Peace", text: "The same parts, now one working app. Nothing to chase." },
];

const SHAPES = new Map([WIDE, TALL].map((l) => [l, strokes(l)]));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Where an entity's name sits: it travels with its box. */
function titleAt(l: Layout, e: number, s: number) {
  const k = s < 1 ? 0 : 1;
  const [a, b] = [l.entities[e].title[k], l.entities[e].title[k + 1]];
  const t = Math.min(1, Math.max(0, s - k));
  const m = t * t * (3 - 2 * t);
  return `translate(${lerp(a.at[0], b.at[0], m).toFixed(1)} ${lerp(a.at[1], b.at[1], m).toFixed(1)}) rotate(${lerp(a.rot ?? 0, b.rot ?? 0, m).toFixed(2)})`;
}

function Drawing({ layout: l, s, className }: { layout: Layout; s: number; className?: string }) {
  const shapes = SHAPES.get(l)!;
  const paid = l.entities[3].app;
  return (
    <svg className={`ptp-svg ${className ?? ""}`} viewBox={`0 0 ${l.w} ${l.h}`} aria-hidden="true" style={{ fontSize: l.size, "--paid": paidFill(s) } as React.CSSProperties}>
      <rect className="ptp-paid" x={paid[0]} y={paid[1]} width={paid[2]} height={paid[3]} />
      {shapes.map((shape, i) => (
        <path key={i} className={i === 7 || i === 10 ? "ptp-on-paid" : undefined} d={pathAt(shape, s, i, shapes.length)} />
      ))}
      {l.entities.map((e, i) => (
        <g key={i} className={i === 3 ? "ptp-last" : undefined}>
          <g data-title={i} transform={titleAt(l, i, s)}>
            {e.title.map((t, k) => (
              <text key={k} data-state={k} opacity={fade(s, k)} className={k ? "ptp-name" : "ptp-note"}>{t.text}</text>
            ))}
          </g>
          {e.rows.map((rows, r) => {
            const box = r ? e.app : e.uml;
            return (
              <g key={r} data-state={r + 1} opacity={fade(s, r + 1)}>
                {rows.map((row, n) => (
                  <text key={row} x={box[0] + l.size} y={box[1] + l.size * 4 + n * l.row}>{row}</text>
                ))}
              </g>
            );
          })}
        </g>
      ))}
      <g className="ptp-marks" data-state={1} opacity={fade(s, 1)}>
        {l.marks.map((m, i) => <text key={i} x={m.at[0]} y={m.at[1]}>{m.text}</text>)}
      </g>
    </svg>
  );
}

/**
 * Scroll scene: a tangle straightens into a class diagram, then becomes the finished app.
 * Without JavaScript, or when someone prefers less motion, the three states show as still pictures.
 */
export default function ProblemToPeace() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scene = el.querySelector<HTMLElement>(".ptp-scene")!;
    const views = [WIDE, TALL].map((l, i) => {
      const svg = scene.querySelectorAll<SVGSVGElement>(".ptp-svg")[i];
      return {
        l, svg, shapes: SHAPES.get(l)!,
        paths: [...svg.querySelectorAll("path")],
        titles: [...svg.querySelectorAll<SVGGElement>("[data-title]")],
        words: [...svg.querySelectorAll<SVGElement>("[data-state]")],
      };
    });
    let frame = 0;
    let shown = 0;
    let seen = false;

    const draw = (s: number) => {
      const v = getComputedStyle(views[0].svg).display === "none" ? views[1] : views[0];
      v.paths.forEach((p, i) => p.setAttribute("d", pathAt(v.shapes[i], s, i, v.shapes.length)));
      v.titles.forEach((t, i) => t.setAttribute("transform", titleAt(v.l, i, s)));
      v.words.forEach((w) => w.setAttribute("opacity", fade(s, Number(w.dataset.state))));
      v.svg.style.setProperty("--paid", paidFill(s));
      scene.dataset.step = String(Math.round(s));
    };
    const tick = () => {
      const r = scene.getBoundingClientRect();
      const target = sceneAt(-r.top / Math.max(1, r.height - innerHeight));
      shown += (target - shown) * 0.16;
      if (Math.abs(target - shown) < 0.001) shown = target;
      draw(shown);
      frame = seen && shown !== target ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (seen && !frame) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    io.observe(scene);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
    };
  }, []);

  return (
    <section ref={root} className="ptp" aria-labelledby="ptp-title">
      <h2 id="ptp-title" className="sr-only">How a problem becomes a working app</h2>
      <div className="ptp-scene" data-step="0">
        <div className="ptp-stage">
          <Drawing layout={WIDE} s={0} className="ptp-wide" />
          <Drawing layout={TALL} s={0} className="ptp-tall" />
          <ol className="ptp-steps">
            {STEPS.map((st) => <li key={st.title}><h3>{st.title}</h3><p>{st.text}</p></li>)}
          </ol>
        </div>
      </div>
      <ol className="ptp-still wrap">
        {STEPS.map((st, i) => (
          <li key={st.title}><Drawing layout={TALL} s={i} /><h3>{st.title}</h3><p>{st.text}</p></li>
        ))}
      </ol>
    </section>
  );
}
