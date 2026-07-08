"use client";
import { useState, useEffect } from "react";
import { useTheme } from "./ThemeProvider";

const SunIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={18}
    height={18}
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    width={18}
    height={18}
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { href: "#skills", label: "Skills" },
    { href: "#work", label: "My Work" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between h-16 px-6 md:px-16 transition-all duration-300 ${
          scrolled ? "border-b backdrop-blur-md" : "border-b border-transparent"
        }`}
        style={{
          background: scrolled ? "var(--bg-nav)" : "transparent",
          borderColor: scrolled ? "var(--border)" : "transparent",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          className="text-xl font-bold tracking-wider transition-opacity hover:opacity-70"
          style={{
            fontFamily: "'Space Mono', monospace",
            color: "var(--accent)",
          }}
        >
          aa
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs uppercase tracking-widest transition-colors duration-200 hover:opacity-100"
                style={{
                  fontFamily: "'Space Mono', monospace",
                  color: "var(--text-sec)",
                  letterSpacing: "0.1em",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--text-sec)")
                }
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: theme toggle + hamburger */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 hover:scale-110"
            style={{
              borderColor: "var(--border-str)",
              color: "var(--text-sec)",
              background: "var(--bg-card)",
            }}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.25 p-1 cursor-pointer"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block w-6 rounded-sm transition-all duration-300"
                style={{
                  height: 2,
                  background: "var(--accent)",
                  transform:
                    open && i === 0
                      ? "translateY(7px) rotate(45deg)"
                      : open && i === 2
                        ? "translateY(-7px) rotate(-45deg)"
                        : "none",
                  opacity: open && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`md:hidden fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 transition-all duration-300 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{
          background: "var(--bg-nav)",
          backdropFilter: "blur(16px)",
          top: 64,
        }}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="text-lg uppercase tracking-widest transition-colors duration-200"
            style={{
              fontFamily: "'Space Mono', monospace",
              color: "var(--accent)",
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
    </>
  );
}
