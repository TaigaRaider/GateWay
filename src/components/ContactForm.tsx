"use client";

import { useState } from "react";
import { PERSON, SERVICES } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error" | "mailto";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const next: Record<string, string> = {};
    if (!data.name?.trim()) next.name = "Please add your name.";
    if (!data.email?.trim()) next.email = "Please add your email so I can reply.";
    else if (!EMAIL_RE.test(data.email.trim())) next.email = "That email doesn't look right.";
    if (!data.message?.trim() || data.message.trim().length < 10)
      next.message = "Tell me a little about the problem (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; fallback?: string };
      if (!res.ok || !json.ok) throw new Error("request failed");

      if (json.fallback === "mailto") {
        const body = `Need: ${data.need}\n\n${data.message}\n\n${data.name} (${data.email})`;
        window.location.href = `mailto:${PERSON.email}?subject=${encodeURIComponent(
          `Project enquiry from ${data.name}`,
        )}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
      } else {
        setStatus("sent");
        form.reset();
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="card form" onSubmit={onSubmit} noValidate aria-label="Project enquiry">
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <span className="err">{errors.name}</span>}
      </div>
      <div className="field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" aria-invalid={!!errors.email} />
        {errors.email && <span className="err">{errors.email}</span>}
      </div>
      <div className="field">
        <label htmlFor="cf-need">What do you need?</label>
        <select id="cf-need" name="need" defaultValue={SERVICES[0].title}>
          {SERVICES.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="cf-message">
          What&apos;s the problem? <small>What frustrates you, who it affects, and any deadline.</small>
        </label>
        <textarea id="cf-message" name="message" rows={5} aria-invalid={!!errors.message} />
        {errors.message && <span className="err">{errors.message}</span>}
      </div>
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send my problem"}
      </button>
      <div aria-live="polite">
        {status === "sent" && <p className="note">Got it. I&apos;ll reply by email, usually within a day.</p>}
        {status === "mailto" && <p className="note">Your mail app should open with the message filled in. If it didn&apos;t, email {PERSON.email}.</p>}
        {status === "error" && <p className="note">That didn&apos;t send. Please email {PERSON.email} or WhatsApp {PERSON.whatsappDisplay}.</p>}
      </div>
    </form>
  );
}
