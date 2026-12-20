"use client";

import { useState } from "react";
import { EMAIL, mailto, FORMSPREE_ID } from "@/data/site";

const NEED_OPTIONS = [
  "A full time role",
  "A contract or part time role",
  "A freelance project",
  "Something else",
] as const;


export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // No Formspree configured: the form still works by opening the visitor's
    // mail app with everything typed. Swaps to in-page submissions the
    // moment a Formspree id is set.
    if (!FORMSPREE_ID) {
      const subject = `Enquiry: ${data.get("need") ?? "new conversation"}`;
      const body = [
        `Name: ${data.get("name") ?? ""}`,
        `Email: ${data.get("email") ?? ""}`,
        `Company: ${data.get("company") ?? ""}`,
        `Need: ${data.get("need") ?? ""}`,
        "",
        `${data.get("message") ?? ""}`,
      ].join("\n");
      window.location.href = mailto(subject, body);
      setStatus("done");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "done" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-surface p-10 text-center">
        <p className="font-display text-2xl text-ink">
          {FORMSPREE_ID ? "Got it, thank you." : "Your email is ready."}
        </p>
        <p className="mt-3 text-ink2">
          {FORMSPREE_ID
            ? "Your message is with me. I will reply by email."
            : `Your mail app should have opened with everything filled in. Press send and I will reply by email. Nothing opened? Email me directly at ${EMAIL}.`}
        </p>
      </div>
    );
  }

  const field =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-dim focus:border-ink2";

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {/* Honeypot — bots fill it, humans never see it */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="eyebrow">Name</label>
          <input id="cf-name" name="name" type="text" required placeholder="Your name" className={`mt-2 ${field}`} />
        </div>
        <div>
          <label htmlFor="cf-email" className="eyebrow">Email</label>
          <input id="cf-email" name="email" type="email" required placeholder="you@company.com" className={`mt-2 ${field}`} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-company" className="eyebrow">Company</label>
        <input id="cf-company" name="company" type="text" placeholder="Company name" className={`mt-2 ${field}`} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-need" className="eyebrow">What is it about?</label>
          <select id="cf-need" name="need" required defaultValue="" className={`mt-2 ${field}`}>
            <option value="" disabled>Select one</option>
            {NEED_OPTIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className="eyebrow">Message</label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder="The role, the team and how you would like to take it forward."
          className={`mt-2 ${field}`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-2 justify-self-start rounded-full bg-ink px-7 py-3.5 font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {status === "error" && (
        <p role="alert" className="text-sm text-ink2">
          {FORMSPREE_ID
            ? "Something went wrong. Please try again, or "
            : "The form is not connected yet. "}
          email me directly at{" "}
          <a
            href={mailto("Project enquiry")}
            className="text-accent underline"
          >
            {EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}
