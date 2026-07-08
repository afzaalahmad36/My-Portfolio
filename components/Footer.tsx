"use client";

export default function Footer() {
  return (
    <footer
      className="flex flex-col items-center gap-3 py-8 px-6 text-center border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <p
        className="text-[0.7rem] tracking-wider"
        style={{ fontFamily: "'Space Mono',monospace", color: "var(--text-muted)" }}
      >
        © 2026 Afzaal Ahmad. All rights reserved.
      </p>
    </footer>
  );
}
