"use client";

export default function Footer() {
  const links = ["Imprint", "Privacy Policy", "Cookie Policy"];

  return (
    <footer
      className="flex flex-col items-center gap-3 py-8 px-6 text-center border-t"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex items-center gap-3 flex-wrap justify-center">
        {links.map((item, i) => (
          <span key={item} className="flex items-center gap-3">
            <a
              href="#"
              className="text-[0.78rem] transition-colors duration-200"
              style={{ color: "var(--text-muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {item}
            </a>
            {i < links.length - 1 && (
              <span className="text-[0.78rem]" style={{ color: "var(--text-muted)" }}>|</span>
            )}
          </span>
        ))}
      </div>
      <p
        className="text-[0.7rem] tracking-wider"
        style={{ fontFamily: "'Space Mono',monospace", color: "var(--text-muted)" }}
      >
        © 2026 Afzaal Ahmad. All rights reserved.
      </p>
    </footer>
  );
}
