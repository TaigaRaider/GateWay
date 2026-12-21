import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band">
      <div className="wrap">
        <h1>404</h1>
        <p className="lede" style={{ margin: "var(--s3) 0 var(--s4)" }}>Nothing lives at this address.</p>
        <Link href="/" className="btn">Back to the home page</Link>
      </div>
    </section>
  );
}
