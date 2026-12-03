import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Homepage design system (light, card-based, one indigo accent).

   • Section    80px mobile / 112px desktop padding, top and bottom
   • Container  1200px max, 20px / 32px gutters
   • Header     centred: chip → 20px → heading → 16px → intro → 56px → content
   • Heading    Inter Tight 500, one size everywhere, accent on key words
   • Cards      white, 20px radius, soft shadow; grouped in a 28px "tray"
   • Accent     Kola indigo, used for buttons, key words and small marks
   ───────────────────────────────────────────────────────────── */

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>
);

export const Section = ({
  id,
  children,
  className = "",
  label,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) => (
  <section id={id} aria-label={label} className={`py-10 md:py-14 ${className}`}>
    <Container>{children}</Container>
  </section>
);

export const Chip = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <p
    className={`r-20 inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-semibold uppercase leading-none tracking-[0.1em] ${
      dark ? "bg-white/10 text-white/80" : "bg-white text-foreground/70 card-shadow"
    }`}
  >
    <span className={`keep-round h-1.5 w-1.5 ${dark ? "bg-white" : "bg-kola"}`} aria-hidden="true" />
    {children}
  </p>
);

export const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={`font-display text-[clamp(2rem,4.4vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.04em] text-balance ${className}`}
  >
    {children}
  </h2>
);

/* Accent word(s) inside a heading */
export const Hi = ({ children }: { children: ReactNode }) => <span className="text-kola">{children}</span>;

export const Body = ({ children, className = "", dark = false }: { children: ReactNode; className?: string; dark?: boolean }) => (
  <p className={`text-[16px] leading-[26px] ${dark ? "text-white/65" : "text-foreground/65"} ${className}`}>{children}</p>
);

export const SectionHeader = ({
  chip,
  title,
  intro,
  dark = false,
}: {
  chip: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
}) => (
  <Reveal className="mx-auto mb-10 md:mb-14 flex max-w-[760px] flex-col items-center text-center">
    <Chip dark={dark}>{chip}</Chip>
    <H2 className="mt-5">{title}</H2>
    {intro && (
      <Body dark={dark} className="mt-4 max-w-[52ch]">
        {intro}
      </Body>
    )}
  </Reveal>
);

/* Top of every inside page: clears the fixed menu bar, then chip → h1 → intro */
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
  <section className="pt-36 md:pt-44 pb-10 md:pb-14">
    <Container>
      <Reveal className="mx-auto flex max-w-[860px] flex-col items-center text-center">
        <Chip>{chip}</Chip>
        <h1 className="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.045em] text-balance">
          {title}
        </h1>
        {intro && <Body className="mt-5 max-w-[58ch] md:text-[18px] md:leading-[29px]">{intro}</Body>}
        {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{children}</div>}
      </Reveal>
    </Container>
  </section>
);

/* Dark closing call-to-action panel used at the bottom of pages */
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
  <Section className="!pb-20 md:!pb-28">
    <Reveal>
      <div className="r-28 kola-panel flex flex-col items-center px-6 py-16 text-center text-white md:px-16 md:py-24">
        <Chip dark>{chip}</Chip>
        <H2 className="mt-5 max-w-[18ch] !text-[clamp(2.25rem,5.2vw,4rem)]">{title}</H2>
        {text && (
          <Body dark className="mt-5 max-w-[48ch]">
            {text}
          </Body>
        )}
        {children && <div className="mt-9 flex flex-col gap-3 sm:flex-row">{children}</div>}
      </div>
    </Reveal>
  </Section>
);

/* Soft grey tray that groups white cards */
export const Tray = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`r-28 border border-black/[0.05] bg-black/[0.035] p-2 md:p-3 ${className}`}>{children}</div>
);

export const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`r-20 bg-white card-shadow ${className}`}>{children}</div>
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
  primary: `${btnBase} bg-kola text-white shadow-[0_8px_20px_-8px_hsl(246_76%_55%/0.7)] hover:brightness-110`,
  dark: `${btnBase} bg-foreground text-white hover:bg-black`,
  light: `${btnBase} bg-white text-foreground card-shadow hover:bg-white/90`,
  outline: `${btnBase} bg-white text-foreground card-shadow hover:shadow-[0_8px_24px_-10px_rgba(16,16,24,0.25)]`,
  ghostDark: `${btnBase} border border-white/20 text-white hover:border-white/60`,
};
export const Arrow = () => (
  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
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
