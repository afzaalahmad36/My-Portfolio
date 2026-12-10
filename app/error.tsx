"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid-bg min-h-screen flex flex-col items-start justify-center px-6 md:px-24">
      <h1 className="font-brand font-bold text-3xl mb-4" style={{ color: "var(--text-primary)" }}>
        Something went wrong
      </h1>
      <button onClick={reset} className="btn-outline">Try again</button>
    </section>
  );
}
