/* Small numbered label that opens every homepage section, e.g. "02 — Services". */
const SectionLabel = ({ n, children, light = false }: { n: string; children: string; light?: boolean }) => (
  <p
    className={`flex items-center gap-3 mb-5 md:mb-6 font-mono text-[11px] uppercase tracking-[0.14em] ${
      light ? "text-white/50" : "text-muted-foreground"
    }`}
  >
    <span>{n}</span>
    <span className={`h-px w-8 ${light ? "bg-white/25" : "bg-foreground/20"}`} aria-hidden="true" />
    <span>{children}</span>
  </p>
);

export default SectionLabel;
