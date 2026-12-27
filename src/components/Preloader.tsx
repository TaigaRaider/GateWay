/**
 * Preloader: one white strip that fills from left to right, then the screen lifts away.
 * Pure CSS, so it never traps the page even without JavaScript. An inline script in the
 * layout adds `seen` to <html> on repeat visits in the same tab session, which hides it.
 */
export default function Preloader() {
  return (
    <div className="pre" aria-hidden="true">
      <i />
    </div>
  );
}
