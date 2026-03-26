"use client";

import { useState, type FormEvent } from "react";

interface CTAProps {
  title: string;
  description: string;
  buttonText: string;
  collectEmail: boolean;
}

export function CTA({ title, description, buttonText, collectEmail }: CTAProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("You're on the list! We'll be in touch.");
        setEmail("");
      } else {
        const data = await res.json();
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <section id="waitlist" className="py-24 md:py-32 relative">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, color-mix(in srgb, var(--accent-color) 8%, transparent), transparent)`,
        }}
      />

      <div className="container-landing relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {title}
          </h2>

          {/* Description */}
          <p className="text-lg text-[var(--text-secondary)] mb-10">
            {description}
          </p>

          {/* Email form or simple CTA */}
          {collectEmail ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@example.com"
                required
                className="flex-1 px-4 py-3.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-all duration-200"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="accent-bg accent-bg-hover text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
              >
                {status === "loading" ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Joining...
                  </span>
                ) : (
                  buttonText
                )}
              </button>
            </form>
          ) : (
            <a
              href="#"
              className="inline-flex items-center gap-2 accent-bg accent-bg-hover text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 accent-glow hover:scale-[1.02] active:scale-[0.98]"
            >
              {buttonText}
            </a>
          )}

          {/* Status message */}
          {status === "success" && (
            <p className="mt-4 text-emerald-400 text-sm font-medium">{message}</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-red-400 text-sm font-medium">{message}</p>
          )}

          {/* Trust note */}
          <p className="mt-6 text-xs text-[var(--text-muted)]">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
