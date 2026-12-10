import { site } from "@/lib/site";

/** Renders only when NEXT_PUBLIC_FIVERR_URL is set. */
export default function HireButton({ className = "btn-outline" }: { className?: string }) {
  if (!site.fiverrUrl) return null;
  return (
    <a href={site.fiverrUrl} target="_blank" rel="noopener noreferrer" className={className}>
      Hire us on Fiverr
    </a>
  );
}
