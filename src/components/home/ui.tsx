import { motion } from "framer-motion";
import type { ReactNode } from "react";

/* Shared building blocks for the homepage sections, so every section has
   the same width, the same heading rhythm and the same buttons. */

export const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>
);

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
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* Small mono eyebrow: "02 / What we do" */
export const Eyebrow = ({ n, children, light = false }: { n: string; children: string; light?: boolean }) => (
  <p
    className={`flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] ${
      light ? "text-white/55" : "text-muted-foreground"
    }`}
  >
    <span className={light ? "text-white" : "text-foreground"}>{n}</span>
    <span className={`h-px w-8 ${light ? "bg-white/25" : "bg-foreground/25"}`} aria-hidden="true" />
    <span>{children}</span>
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
    className={`font-display text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.02] tracking-[-0.035em] text-balance ${className}`}
  >
    <span className={`font-medium ${light ? "text-white/45" : "text-muted-foreground"}`}>{lead} </span>
    <span className={`font-semibold ${light ? "text-white" : "text-foreground"}`}>{strong}</span>
  </h2>
);

/* Square buttons, two weights. */
export const btnPrimary =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap bg-foreground px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-foreground/85";
export const btnSecondary =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap border border-foreground/15 bg-white px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/50";
export const btnOnDark =
  "group inline-flex items-center justify-center gap-2.5 whitespace-nowrap bg-white px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-white/85";
export const arrowNudge = "transition-transform duration-300 group-hover:translate-x-0.5";
