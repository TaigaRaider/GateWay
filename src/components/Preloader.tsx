/**
 * Code-editor preloader. Pure CSS: it types three lines, then lifts away by itself,
 * so it never traps the page even without JavaScript. An inline script in the layout
 * adds `seen` to <html> on repeat visits in the same tab session, which hides it.
 */
const LINES = [
  { n: 1, w: 34, html: '<span class="k">const</span> problem = <span class="k">await</span> <span class="f">listen</span>(you);' },
  { n: 2, w: 27, html: '<span class="k">const</span> model = <span class="f">uml</span>(problem);' },
  { n: 3, w: 31, html: '<span class="f">ship</span>(<span class="f">build</span>(model)); <span class="c">// → peace</span>' },
];

export default function Preloader() {
  return (
    <div className="pre" aria-hidden="true">
      <div className="pre-win">
        <div className="pre-bar">
          <i /><i /><i />
          <span>gateway.ts</span>
        </div>
        <pre className="pre-code">
          {LINES.map((l) => (
            <span key={l.n} className="pre-line" style={{ "--i": l.n - 1, "--w": l.w } as React.CSSProperties}>
              <b>{l.n}</b>
              <code dangerouslySetInnerHTML={{ __html: l.html }} />
            </span>
          ))}
        </pre>
      </div>
    </div>
  );
}
