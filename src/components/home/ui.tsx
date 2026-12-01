import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

/* Shared building blocks for the homepage sections, so every section has
   the same width, heading rhythm, card shape and buttons. */

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
);

const EASE = [0.22, 1, 0.36, 1] as const;

export const Reveal = ({
  children,
  delay = 0,
  className = "",
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.8, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/* Small pill eyebrow: "● What we do" */
export const Eyebrow = ({ children, light = false }: { children: string; light?: boolean }) => (
  <p
    className={`r-20 inline-flex items-center gap-2 px-3.5 py-1.5 text-[12px] font-medium tracking-[0.02em] ${
      light ? "bg-white/10 text-white/80" : "bg-white text-foreground/75 border border-black/[0.06]"
    }`}
  >
    <span className={`keep-round h-1.5 w-1.5 ${light ? "bg-white" : "bg-foreground"}`} aria-hidden="true" />
    {children}
  </p>
);

/* Two-tone section heading: grey lead-in, near-black payoff. */
export const Heading = ({
  lead,
  strong,
  light = false,
  className = "",
}: {
  lead: string;
  strong: string;
  light?: boolean;
  className?: string;
}) => (
  <h2
    className={`font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[1] tracking-[-0.045em] text-balance ${className}`}
  >
    <span className={`font-medium ${light ? "text-white/45" : "text-foreground/40"}`}>{lead} </span>
    <span className={`font-semibold ${light ? "text-white" : "text-foreground"}`}>{strong}</span>
  </h2>
);

/* Paragraph whose words light up one by one as it scrolls through the viewport. */
const Word = ({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {children}
    </motion.span>
  );
};

export const ScrollText = ({ text, className = "" }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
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

/* Counts up from 0 the first time it scrolls into view: "199+" → 0…199 then "+". */
export const CountUp = ({ value, className = "" }: { value: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = value.match(/^(\d+)(.*)$/);
  useEffect(() => {
    if (!inView || !match || !ref.current) return;
    const target = Number(match[1]);
    const controls = animate(0, target, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${Math.round(v)}${match[2]}`;
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);
  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};

/* Rounded buttons (20px), three weights. */
const btnBase =
  "r-20 group inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-6 py-3.5 text-sm font-medium transition-all duration-300";
export const btnPrimary = `${btnBase} bg-foreground text-white hover:bg-black hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]`;
export const btnSecondary = `${btnBase} bg-white text-foreground border border-black/[0.08] hover:border-black/30`;
export const btnOnDark = `${btnBase} bg-white text-foreground hover:bg-white/90`;
export const arrowNudge = "transition-transform duration-300 group-hover:translate-x-0.5";

/* Round arrow button used on rows and cards; fills black on hover of the parent group. */
export const ArrowDot = ({ children, dark = false }: { children: ReactNode; dark?: boolean }) => (
  <span
    className={`keep-round flex h-11 w-11 shrink-0 items-center justify-center border transition-all duration-300 ${
      dark
        ? "border-white/20 text-white group-hover:bg-white group-hover:text-foreground"
        : "border-black/10 text-foreground group-hover:bg-foreground group-hover:text-white group-hover:border-foreground"
    }`}
  >
    {children}
  </span>
);
