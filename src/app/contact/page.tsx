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
    <section className="max-w-lg">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        Contact
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Send a message and I’ll get back to you — usually within 24 hours.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5"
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
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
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
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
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
            className="h-32 w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-400 outline-none focus:border-blue-500 dark:border-white/15 dark:bg-slate-900/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400"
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
          className="rounded-xl bg-slate-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
        >
          {status === "sending" ? "Sending..." : "Send"}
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
