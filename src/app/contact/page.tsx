"use client";
import { useState } from "react";

type ContactResponse = {
  ok: boolean;
  previewUrl?: string | null;
  error?: string;
  message?: string;
  details?: unknown;
};

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    setStatus("sending");
    setErrorMsg(null);
    setPreviewUrl(null);

    try {
      const payload = Object.fromEntries(form.entries());

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data: ContactResponse | null = null;
      try {
        data = (await res.json()) as ContactResponse;
      } catch {
        data = null;
      }

      const failed = !res.ok || (data && data.ok === false);
      if (failed) {
        const msg =
          (data && (data.error || data.message)) ||
          `Request failed (${res.status})`;
        setErrorMsg(msg);
        setStatus("error");
        return;
      }

      if (data?.previewUrl) setPreviewUrl(data.previewUrl ?? null);
      setStatus("sent");
      formEl.reset();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Unexpected error";
      console.error("Contact submit error:", err);
      setErrorMsg(msg);
      setStatus("error");
    }
  }

  return (
    <section className="max-w-xl fade-up">
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/90 px-3 py-1 text-xs font-medium text-sky-700 backdrop-blur-sm dark:border-sky-400/30 dark:bg-sky-500/10 dark:text-sky-300">
        <span
          className="h-1.5 w-1.5 rounded-full bg-sky-500 dark:bg-sky-400"
          aria-hidden="true"
        />
        Open to Opportunities &amp; Collaborations
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">
        Contact
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Send a message and I’ll get back to you — usually within 24 hours.
      </p>

      <div className="mt-5 flex flex-wrap gap-2.5 text-sm">
        <a
          href="mailto:avinashpachauri6@gmail.com"
          className="inline-flex items-center gap-2 rounded-xl border border-sky-200/80 bg-white/80 px-4 py-2 font-medium text-slate-800 shadow-[0_4px_14px_-8px_rgba(2,132,199,0.25)] backdrop-blur-md transition hover:border-sky-400 hover:text-sky-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-sky-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          avinashpachauri6@gmail.com
        </a>
        <a
          href="https://www.linkedin.com/in/avinash-pachauri"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-sky-200/80 bg-white/80 px-4 py-2 font-medium text-slate-800 shadow-[0_4px_14px_-8px_rgba(2,132,199,0.25)] backdrop-blur-md transition hover:border-sky-400 hover:text-sky-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:shadow-none dark:hover:border-sky-400/50 dark:hover:bg-white/10 dark:hover:text-sky-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
          LinkedIn ↗
        </a>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span className="rounded-full border border-slate-200/80 bg-white/75 px-3 py-1 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
          Typical reply: &lt; 24h
        </span>
        <span className="rounded-full border border-slate-200/80 bg-white/75 px-3 py-1 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
          QA Automation · Data Analytics
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-2xl border border-sky-200/80 bg-white/82 p-6 shadow-[0_10px_30px_-14px_rgba(2,132,199,0.24)] backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/55 dark:shadow-sm"
      >
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            placeholder="Your name"
            className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            placeholder="Your email"
            className="w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Your message"
            className="h-32 w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-sky-500 dark:border-white/15 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
          />
        </div>

        {/* honeypot (keep hidden) */}
        <input
          type="text"
          name="website"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <button
          disabled={status === "sending"}
          className="rounded-xl bg-gradient-to-r from-sky-600 to-cyan-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:opacity-95 disabled:opacity-60 dark:from-sky-500 dark:to-cyan-500"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "sent" && (
          <p className="text-sm text-green-700 dark:text-green-400">
            Thanks! Message sent.
            {previewUrl && (
              <>
                {" "}
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline"
                >
                  View email preview
                </a>
              </>
            )}
          </p>
        )}

        {status === "error" && (
          <p className="text-sm text-red-700 dark:text-red-400">
            Something went wrong{errorMsg ? ` — ${errorMsg}` : ""}.
          </p>
        )}
      </form>
    </section>
  );
}
