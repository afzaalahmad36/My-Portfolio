/**
 * Runs before first paint (inlined in app/layout.tsx) so the <html> `dark` class
 * is set without a flash. Kept out of the "use client" ThemeProvider module so the
 * server layout receives the real string, not a client reference.
 * Storage access and the system-preference fallback are guarded separately, so
 * blocked storage still falls back to the OS setting.
 */
export const THEME_INIT_SCRIPT = `(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")})();`;
