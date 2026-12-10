import GridBackdrop from "./GridBackdrop";

export default function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="relative pt-32 pb-10">
      <GridBackdrop />
      <div className="relative max-w-275 mx-auto px-6 md:px-12">
        <h1
          className="font-brand font-bold leading-tight mb-5 reveal"
          style={{ fontSize: "clamp(1.9rem,4.5vw,3rem)", color: "var(--text-primary)" }}
        >
          {title}
        </h1>
        <p className="text-base leading-relaxed max-w-160 reveal" style={{ color: "var(--text-sec)", ["--i" as string]: 1 }}>
          {intro}
        </p>
      </div>
    </header>
  );
}
