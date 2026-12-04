import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Site design system: OPEN layout, no boxes.

   Content sits directly on full-width bands. Structure comes from
   whitespace, big type, hairline rules and band colour, never from
   cards, trays, shadows or rounded containers.

   • Bands      every <Section> is a full-width band: tone "grey" (page),
                "white" or "dark" (indigo-black, full bleed). Alternate them.
   • Spacing    64px mobile / 104px desktop above and below, every band
   • Container  1240px max, 20px / 40px gutters
   • Header     eyebrow → 16px → heading → 16px → intro → 48–64px → content
                left-aligned by default; centre only for short, symmetric bands
   • Heading    Inter Tight 500, one size everywhere, accent on key words
   • Dividers   1px hairlines (border-line / border-line-dark); grids of
                items are separated by hairlines, not placed in cards
   • Radius     only on media (images r-14) and controls (buttons, inputs,
                pills, icon chips). Never on a section or a group of content.
   • Accent     Kola indigo for buttons, key words, small marks
   ───────────────────────────────────────────────────────────── */

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>
);

export type Tone = "grey" | "white" | "dark";

const TONE: Record<Tone, string> = {
  grey: "",
  white: "bg-white",
  dark: "kola-panel text-white",
};

/* A full-width band. `tone` sets its background; content is held in the container. */
export const Section = ({
  id,
  children,
  className = "",
  label,
  tone = "grey",
  bleed = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  label?: string;
  tone?: Tone;
  /** true = children are not wrapped in the container (for marquees, full-bleed media) */
  bleed?: boolean;
}) => (
  <section id={id} aria-label={label} data-tone={tone} className={`py-16 md:py-[104px] ${TONE[tone]} ${className}`}>
    {bleed ? children : <Container>{children}</Container>}
  </section>
);

/* Hairline colours for the current band */
export const line = "border-foreground/[0.12]";
export const lineDark = "border-white/[0.14]";

/* Eyebrow label: plain text with a small indigo square, no pill */
export const Chip = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p
    className={`inline-flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.12em] ${
      dark ? "text-white/65" : "text-foreground/60"
    }`}
  >
    <span className={`h-2 w-2 ${dark ? "bg-white" : "bg-kola"}`} aria-hidden="true" />
    {children}
  </p>
);

export const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={`font-display text-[clamp(2.1rem,4.8vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.045em] text-balance ${className}`}
  >
    {children}
  </h2>
);

/* Accent word(s) inside a heading. On dark bands pass `dark` for a lighter indigo. */
export const Hi = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <span className={dark ? "text-[#aaa4ff]" : "text-kola"}>{children}</span>
);

export const Body = ({ children, className = "", dark = false }: { children: ReactNode; className?: string; dark?: boolean }) => (
  <p className={`text-[16px] leading-[26px] md:text-[17px] md:leading-[28px] ${dark ? "text-white/65" : "text-foreground/65"} ${className}`}>
    {children}
  </p>
);

/* Eyebrow + heading on the left, optional intro / action on the right (or all centred). */
export const SectionHeader = ({
  chip,
  title,
  intro,
  action,
  dark = false,
  center = false,
}: {
  chip: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  dark?: boolean;
  center?: boolean;
}) =>
  center ? (
    <Reveal className="mx-auto mb-12 md:mb-16 flex max-w-[820px] flex-col items-center text-center">
      <Chip dark={dark}>{chip}</Chip>
      <H2 className="mt-5">{title}</H2>
      {intro && (
        <Body dark={dark} className="mt-5 max-w-[54ch]">
          {intro}
        </Body>
      )}
      {action && <div className="mt-7">{action}</div>}
    </Reveal>
  ) : (
    <Reveal className="mb-12 md:mb-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
      <div>
        <Chip dark={dark}>{chip}</Chip>
        <H2 className="mt-5 max-w-[18ch]">{title}</H2>
      </div>
      {(intro || action) && (
        <div className="lg:pb-2">
          {intro && (
            <Body dark={dark} className="max-w-[46ch]">
              {intro}
            </Body>
          )}
          {action && <div className={intro ? "mt-6" : ""}>{action}</div>}
        </div>
      )}
    </Reveal>
  );

/* Top of every inside page: clears the fixed menu bar. Left-aligned, large. */
export const PageHero = ({
  chip,
  title,
  intro,
  children,
}: {
  chip: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) => (
  <section className="pt-36 md:pt-48 pb-14 md:pb-20">
    <Container>
      <Reveal>
        <Chip>{chip}</Chip>
        <h1 className="mt-6 max-w-[16ch] font-display text-[clamp(2.75rem,7.4vw,6rem)] font-medium leading-[0.98] tracking-[-0.05em] text-balance">
          {title}
        </h1>
        <div className={`mt-10 md:mt-14 grid grid-cols-1 gap-8 border-t ${line} pt-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
          <div>{intro && <Body className="max-w-[56ch] md:text-[19px] md:leading-[31px]">{intro}</Body>}</div>
          {children && <div className="flex flex-wrap items-start gap-3 lg:justify-end">{children}</div>}
        </div>
      </Reveal>
    </Container>
  </section>
);

/* Closing call to action: a full-width dark band, not a panel. */
export const CtaPanel = ({
  chip = "Start a project",
  title,
  text,
  children,
}: {
  chip?: string;
  title: ReactNode;
  text?: ReactNode;
  children?: ReactNode;
}) => (
  <Section tone="dark">
    <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-16">
      <div>
        <Chip dark>{chip}</Chip>
        <h2 className="mt-6 max-w-[14ch] font-display text-[clamp(2.6rem,6.6vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-balance">
          {title}
        </h2>
      </div>
      <div>
        {text && <Body dark>{text}</Body>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </Reveal>
  </Section>
);

/* Deprecated box helpers, kept only so older imports compile. They render no box. */
export const Tray = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);
export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
);

const EASE = [0.22, 1, 0.36, 1] as const;

export const Reveal = ({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* Buttons: 48px tall, 14px radius */
const btnBase =
  "r-14 group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap px-5 text-[15px] font-medium transition-all duration-300";
export const btn = {
  primary: `${btnBase} bg-kola text-white hover:brightness-110`,
  dark: `${btnBase} bg-foreground text-white hover:bg-black`,
  light: `${btnBase} bg-white text-foreground hover:bg-white/90`,
  outline: `${btnBase} border border-foreground/20 text-foreground hover:border-foreground`,
  ghostDark: `${btnBase} border border-white/25 text-white hover:border-white`,
};
export const Arrow = () => (
  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
);

/* Underlined text link with arrow */
export const TextLink = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={`group inline-flex items-center gap-2 border-b pb-1 text-[15px] font-medium ${
      dark ? "border-white/40 text-white hover:border-white" : "border-foreground/40 text-foreground hover:border-foreground"
    }`}
  >
    {children}
    <Arrow />
  </span>
);

/* Statement whose words light up as it scrolls through the viewport. Accent segments stay indigo. */
const Word = ({
  children,
  progress,
  range,
  accent,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className={`inline-block mr-[0.25em] ${accent ? "text-kola" : ""}`}>
      {children}
    </motion.span>
  );
};

export const ScrollText = ({ parts, className = "" }: { parts: { t: string; accent?: boolean }[]; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = parts.flatMap((p) => p.t.split(" ").filter(Boolean).map((w) => ({ w, accent: !!p.accent })));
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{parts.map((p) => p.t).join(" ")}</span>
      <span aria-hidden="true">
        {words.map((x, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={x.accent}>
            {x.w}
          </Word>
        ))}
      </span>
    </p>
  );
};

export const CountUp = ({ value, className = "" }: { value: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/);
    if (!inView || !match || !ref.current) return;
    const controls = animate(0, Number(match[1]), {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${match[2]}`;
      },
    });
    return () => controls.stop();
  }, [inView, value]);
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};
