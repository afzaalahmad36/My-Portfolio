export default function SectionHeading({
  children,
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Tag
      className="font-brand flex items-center gap-5 uppercase tracking-[0.18em] text-sm mb-12"
      style={{ color: "var(--text-sec)" }}
    >
      {children}
      <span className="flex-1 max-w-75 h-px" style={{ background: "var(--border)" }} />
    </Tag>
  );
}
