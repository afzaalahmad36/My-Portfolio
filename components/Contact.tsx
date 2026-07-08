"use client";
import { useState } from "react";

type Field = "name" | "email" | "subject" | "message";

export default function Contact() {
  const [form, setForm] = useState<Record<Field, string>>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [toast, setToast] = useState<{
    msg: string;
    type: "success" | "error";
  } | null>(null);

  const showToast = (msg: string, type: "success" | "error") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      showToast("Please fill in all fields.", "error");
      return;
    }
    if (!consent) {
      showToast("Please accept the privacy policy.", "error");
      return;
    }
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setConsent(false);
      showToast("Message sent successfully!", "success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1200);
  };

  const FloatingField = ({
    id,
    label,
    maxLength,
    type = "text",
    textarea = false,
  }: {
    id: Field;
    label: string;
    maxLength: number;
    type?: string;
    textarea?: boolean;
  }) => {
    const filled = form[id].length > 0;
    const baseClass = `
      w-full rounded-lg border text-sm outline-none
      transition-all duration-200
      ${textarea ? "pt-6 pb-3 min-h-[140px] resize-y" : "pt-5 pb-2"}
      px-4
    `;

    return (
      <div className="relative">
        {textarea ? (
          <textarea
            id={id}
            value={form[id]}
            maxLength={maxLength}
            rows={5}
            placeholder=" "
            onChange={(e) => setForm({ ...form, [id]: e.target.value })}
            className={baseClass}
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
        ) : (
          <input
            id={id}
            type={type}
            value={form[id]}
            maxLength={maxLength}
            placeholder=" "
            onChange={(e) => setForm({ ...form, [id]: e.target.value })}
            className={baseClass}
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
          />
        )}
        <label
          htmlFor={id}
          className="absolute left-4 pointer-events-none capitalize transition-all duration-200"
          style={{
            top: filled ? "0.35rem" : textarea ? "1rem" : "50%",
            transform: filled || textarea ? "none" : "translateY(-50%)",
            fontSize: filled ? "0.62rem" : "0.85rem",
            color: filled ? "var(--accent)" : "var(--text-muted)",
          }}
        >
          {label}
        </label>
        <span
          className="absolute right-3 bottom-2 text-[0.6rem]"
          style={{
            fontFamily: "'Space Mono',monospace",
            color: "var(--text-muted)",
          }}
        >
          {form[id].length}/{maxLength}
        </span>
      </div>
    );
  };

  return (
    <section id="contact" className="max-w-275 mx-auto px-6 md:px-12 py-24">
      <h2
        className="flex items-center gap-5 uppercase tracking-[0.18em] text-sm mb-6"
        style={{
          fontFamily: "'Space Mono',monospace",
          color: "var(--text-sec)",
        }}
      >
        CONTACT ME
        <span
          className="flex-1 max-w-75 h-px"
          style={{ background: "var(--border)" }}
        />
      </h2>

      <p
        className="text-[0.95rem] leading-relaxed max-w-145 mb-12"
        style={{ color: "var(--text-sec)" }}
      >
        Don&apos;t hesitate to reach out with any questions or ideas. I&apos;m
        here to listen, offer insights, and have enriching discussions. Your
        message could spark something wonderful—let&apos;s start a dialogue!
      </p>

      <form onSubmit={handleSubmit} className="max-w-170 flex flex-col gap-6">
        {/* Name + Email row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FloatingField id="name" label="Name" maxLength={50} />
          <FloatingField id="email" label="Email" maxLength={50} type="email" />
        </div>

        <FloatingField id="subject" label="Subject" maxLength={50} />
        <FloatingField id="message" label="Message" maxLength={500} textarea />

        {/* Consent */}
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => setConsent(!consent)}
            className="mt-0.5 w-4.5 h-4.5 min-w-4.5 rounded flex items-center justify-center shrink-0 border transition-all duration-200"
            style={{
              background: consent ? "var(--accent)" : "var(--bg-card)",
              borderColor: "var(--border-str)",
            }}
          >
            {consent && (
              <span className="text-white text-xs leading-none">✓</span>
            )}
          </button>
          <p
            className="text-[0.78rem] leading-relaxed cursor-pointer"
            style={{ color: "var(--text-sec)" }}
            onClick={() => setConsent(!consent)}
          >
            I agree to the use of cookies and the processing of my entered data
            as described in the Cookie Policy and Privacy Policy.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "sending"}
          className="self-start px-8 py-3 text-xs uppercase tracking-widest rounded-sm border transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-60"
          style={{
            fontFamily: "'Space Mono',monospace",
            border: "1px solid var(--accent)",
            color: status === "sent" ? "var(--bg)" : "var(--accent)",
            background: status === "sent" ? "var(--accent)" : "transparent",
            cursor: status === "sending" ? "wait" : "pointer",
            letterSpacing: "0.12em",
          }}
          onMouseEnter={(e) => {
            if (status === "idle")
              e.currentTarget.style.background = `rgba(var(--accent-rgb),0.1)`;
          }}
          onMouseLeave={(e) => {
            if (status === "idle")
              e.currentTarget.style.background = "transparent";
          }}
        >
          {status === "sending"
            ? "Sending…"
            : status === "sent"
              ? "Sent ✓"
              : "Send"}
        </button>
      </form>

      {/* Toast */}
      {toast && (
        <div
          className="fixed bottom-8 right-8 px-6 py-3 rounded-lg text-[0.78rem] text-white z-50"
          style={{
            fontFamily: "'Space Mono',monospace",
            background: toast.type === "success" ? "var(--accent)" : "#dc2626",
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            animation: "fadeInUp 0.3s ease",
          }}
        >
          {toast.msg}
        </div>
      )}
    </section>
  );
}
