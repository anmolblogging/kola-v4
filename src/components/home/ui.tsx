import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/* ─────────────────────────────────────────────────────────────
   Homepage design system. Every section is built from these, so
   spacing and type are identical everywhere:

   • Section padding   96px mobile / 128px desktop, top and bottom
   • Container         1200px max, 20px / 32px side gutters
   • Header            eyebrow → 16px → heading → 56px → content
   • Heading           Archivo 800, one size for every section
   • Body              16px / 26px at 72% ink
   • Surfaces          flat; 1px ink borders, 16px radius
   ───────────────────────────────────────────────────────────── */

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>
);

export const Section = ({
  id,
  children,
  dark = false,
  className = "",
  label,
}: {
  id?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  label?: string;
}) => (
  <section
    id={id}
    aria-label={label}
    className={`py-24 md:py-32 ${dark ? "bg-foreground text-[#ebebeb]" : ""} ${className}`}
  >
    <Container>{children}</Container>
  </section>
);

export const Eyebrow = ({ children, dark = false }: { children: string; dark?: boolean }) => (
  <p className={`text-[12px] font-semibold uppercase leading-none tracking-[0.08em] ${dark ? "text-white/50" : "text-foreground/55"}`}>
    {children}
  </p>
);

export const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <h2
    className={`font-display text-[clamp(2.25rem,4.6vw,3.5rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-balance ${className}`}
  >
    {children}
  </h2>
);

/* eyebrow + heading on the left, optional text or button on the right; always 56px above the content */
export const SectionHeader = ({
  eyebrow,
  title,
  aside,
  dark = false,
  center = false,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  dark?: boolean;
  center?: boolean;
}) => (
  <Reveal
    className={`mb-12 md:mb-14 flex flex-col gap-6 ${
      center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between md:gap-12"
    }`}
  >
    <div className={center ? "flex flex-col items-center" : "max-w-[720px]"}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <H2 className="mt-4">{title}</H2>
    </div>
    {aside && <div className={center ? "" : "md:max-w-[380px] md:shrink-0"}>{aside}</div>}
  </Reveal>
);

export const Body = ({ children, className = "", dark = false }: { children: ReactNode; className?: string; dark?: boolean }) => (
  <p className={`text-[16px] leading-[26px] ${dark ? "text-white/65" : "text-foreground/70"} ${className}`}>{children}</p>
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

/* Buttons: 48px tall, 20px radius, label + round arrow chip (same pattern as the Kola SEO site). */
const btnBase =
  "r-20 group inline-flex h-12 items-center gap-3 whitespace-nowrap pl-5 pr-2 text-[15px] font-semibold transition-colors duration-300";
const chipBase = "keep-round flex h-8 w-8 items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5";

export const btn = {
  dark: `${btnBase} bg-foreground text-[#ebebeb] hover:bg-black`,
  light: `${btnBase} bg-[#ebebeb] text-foreground hover:bg-white`,
  outline: `${btnBase} border border-foreground text-foreground hover:bg-foreground hover:text-[#ebebeb]`,
};

export const BtnChip = ({ on = "dark" }: { on?: "dark" | "light" | "outline" }) => (
  <span
    className={`${chipBase} ${
      on === "dark" ? "bg-[#ebebeb] text-foreground" : on === "light" ? "bg-foreground text-[#ebebeb]" : "bg-foreground text-[#ebebeb] group-hover:bg-[#ebebeb] group-hover:text-foreground"
    }`}
  >
    <ArrowRight size={15} strokeWidth={2.25} />
  </span>
);

/* Underlined text link: "View all projects →" */
export const TextLink = ({ children }: { children: ReactNode }) => (
  <span className="group inline-flex items-center gap-2 border-b border-foreground pb-1 text-[15px] font-semibold">
    {children}
    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
  </span>
);

/* Words light up one by one as the paragraph scrolls through the viewport. */
const Word = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {children}
    </motion.span>
  );
};

export const ScrollText = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
            {w}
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
