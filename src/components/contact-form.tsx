"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Contact form — UI complete, delivery deliberately not wired.
 *
 * The site is a static export, so there's no Next.js server to POST to. Two
 * ways to finish this, both about ten minutes of work:
 *
 *   1. A form service (Formspree, Basin, Web3Forms). Change the <form> to
 *      `action="https://formspree.io/f/XXXX" method="POST"` and delete the
 *      onSubmit handler below. Simplest option; no code to maintain.
 *
 *   2. A Cloudflare Worker. Add a route to wrangler.jsonc that intercepts
 *      /api/contact before static assets, and have it forward to an email
 *      API (MailChannels, Resend). Keeps everything on your own domain.
 *
 * Until then, submitting explains itself and offers the mailto fallback —
 * a form that silently swallows a recruiter's message is worse than no form.
 */
export function ContactForm() {
  const [state, setState] = useState<"idle" | "unwired">("idle");

  return (
    <form
      className="mt-10 flex flex-col gap-8"
      onSubmit={(e) => {
        e.preventDefault();
        setState("unwired");
      }}
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>

      <Field label="Company" name="company" autoComplete="organization" />

      <label className="flex flex-col gap-3">
        <span className="eyebrow text-ink-faint">Message</span>
        <textarea
          name="message"
          rows={6}
          required
          className="resize-y border-b border-rule-strong bg-transparent pb-3 text-ink outline-none transition-colors duration-300 placeholder:text-ink-faint focus:border-accent"
          placeholder="What you're hiring for, and when you need someone."
        />
      </label>

      <div className="mt-4 flex flex-wrap items-center gap-5">
        <button
          type="submit"
          className="eyebrow inline-flex items-center gap-2.5 rounded-full bg-ink px-6 py-3 text-paper transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
        >
          Send message
          <span aria-hidden>&#8594;</span>
        </button>

        <p
          role="status"
          aria-live="polite"
          className={cn(
            "text-sm text-ink-muted transition-opacity duration-300",
            state === "unwired" ? "opacity-100" : "opacity-0",
          )}
        >
          Not connected yet — email{" "}
          <a href={`mailto:${site.email}`} className="link-draw text-accent">
            {site.email}
          </a>{" "}
          directly.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="flex flex-col gap-3">
      <span className="eyebrow text-ink-faint">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        className="border-b border-rule-strong bg-transparent pb-3 text-ink outline-none transition-colors duration-300 focus:border-accent"
      />
    </label>
  );
}
