import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Body, H2, Reveal, Section, SectionHeader, line } from "./ui";

type P = { icon: IconType; name: string; color: string };
const p = (icon: IconType, name: string, color: string): P => ({ icon, name, color });

const GROUPS: { title: string; items: P[] }[] = [
  {
    title: "Websites & stores",
    items: [
      p(SiWordpress, "WordPress", "#21759B"),
      p(SiShopify, "Shopify", "#7AB55C"),
      p(SiWoocommerce, "WooCommerce", "#96588A"),
      p(SiWebflow, "Webflow", "#146EF5"),
      p(SiFramer, "Framer", "#0055FF"),
      p(SiFigma, "Figma", "#F24E1E"),
      p(SiCanva, "Canva", "#00C4CC"),
    ],
  },
  {
    title: "Custom builds",
    items: [
      p(SiReact, "React", "#149ECA"),
      p(SiNextdotjs, "Next.js", "#111111"),
      p(SiTailwindcss, "Tailwind CSS", "#06B6D4"),
      p(SiTypescript, "TypeScript", "#3178C6"),
      p(SiNodedotjs, "Node.js", "#5FA04E"),
      p(SiPython, "Python", "#3776AB"),
      p(SiSupabase, "Supabase", "#3FCF8E"),
    ],
  },
  {
    title: "Search & ads",
    items: [
      p(SiGoogleanalytics, "Google Analytics", "#E37400"),
      p(SiGooglesearchconsole, "Search Console", "#458CF5"),
      p(SiGoogletagmanager, "Tag Manager", "#246FDB"),
      p(SiGoogleads, "Google Ads", "#4285F4"),
      p(SiMeta, "Meta Ads", "#0467DF"),
      p(SiSemrush, "Semrush", "#FF642D"),
    ],
  },
  {
    title: "Automation & hosting",
    items: [
      p(SiHubspot, "HubSpot", "#FF7A59"),
      p(SiZapier, "Zapier", "#FF4F00"),
      p(SiVercel, "Vercel", "#111111"),
      p(SiCloudflare, "Cloudflare", "#F38020"),
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);
const INNER = [0, 1, 3, 7, 8, 14, 17, 21].map((i) => ALL[i]);
const OUTER = ALL.filter((x) => !INNER.includes(x)).slice(0, 12);

/* Logos placed evenly on a circle; the ring turns and each logo counter-turns to stay upright. */
const Ring = ({ items, radius, speed, reverse = false }: { items: P[]; radius: number; speed: string; reverse?: boolean }) => (
  <div className={`orbit-ring absolute inset-0 ${reverse ? "reverse" : ""}`} style={{ ["--orbit-speed" as string]: speed }}>
    {items.map(({ icon: Icon, name, color }, i) => {
      const a = (360 / items.length) * i;
      return (
        <span
          key={name}
          className="absolute left-1/2 top-1/2"
          style={{ transform: `translate(-50%, -50%) rotate(${a}deg) translateY(-${radius}cqw) rotate(${-a}deg)` }}
        >
          <span className={`orbit-item r-12 flex h-[10.5cqw] w-[10.5cqw] max-h-12 max-w-12 min-h-8 min-w-8 items-center justify-center border ${line} bg-white`}>
            <Icon color={color} className="h-[48%] w-[48%]" />
          </span>
        </span>
      );
    })}
  </div>
);

const VOICES = [
  {
    quote:
      "Working with Kola Communications has been a game-changer for our business. Their innovative approach to content and design helped us connect more deeply with our audience.",
    name: "Dhairya Shah",
    role: "Content & Design",
  },
  {
    quote:
      "From initial brand strategy to digital execution, Kola delivered beyond expectations. Our organic visibility and qualified leads skyrocketed within months.",
    name: "Aakash Mehta",
    role: "Head of Growth, Zenith Labs",
  },
  {
    quote:
      "The strategic clarity and design finesse Kola brings to the table are unmatched. They transformed our digital presence into our most powerful sales asset.",
    name: "Priya Nair",
    role: "Marketing Director, Horizon Media",
  },
];

export const PlatformsSection = () => (
    <Section id="platforms" tone="grey">
      <SectionHeader
        chip="Platforms & tools"
        title="The platforms we work with every day."
        intro="We pick the stack that suits your business, not the one we happen to know."
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Orbit: Kola in the middle, the tools around it, drawn straight on the band */}
        <Reveal className="flex justify-center overflow-hidden">
          <div className="orbit relative aspect-square w-full max-w-[320px] sm:max-w-[420px]" aria-hidden="true">
            <span className={`keep-round absolute inset-[11%] border ${line}`} />
            <span className={`keep-round absolute inset-[28%] border ${line}`} />
            <Ring items={OUTER} radius={39} speed="80s" />
            <Ring items={INNER} radius={22} speed="55s" reverse />
            <img
              src="/Kola.jpg"
              alt=""
              className="r-14 absolute left-1/2 top-1/2 h-[17cqw] w-[17cqw] max-h-[72px] max-w-[72px] -translate-x-1/2 -translate-y-1/2 ring-1 ring-foreground/10 shadow-[0_10px_24px_-10px_rgba(20,20,19,0.2)]"
            />
          </div>
        </Reveal>

        {/* The same tools by name, grouped by what we use them for: open hairline rows */}
        <Reveal delay={0.08}>
          <dl className={`border-b ${line}`}>
            {GROUPS.map((g) => (
              <div key={g.title} className={`grid grid-cols-1 gap-2.5 border-t ${line} py-5 sm:grid-cols-[170px_1fr] sm:gap-6 md:py-6`}>
                <dt className="font-display text-[17px] font-medium leading-snug tracking-[-0.02em] text-foreground sm:pt-0.5">{g.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                    {g.items.map(({ icon: Icon, name, color }) => (
                      <li key={name} className="inline-flex items-center gap-2 text-[14px] font-medium text-foreground/80">
                        <Icon size={15} color={color} className="shrink-0" aria-hidden="true" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
);

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const DECK_THEMES = [
  {
    card: "bg-white text-foreground border-black/[0.1] shadow-[0_22px_50px_-20px_rgba(0,0,0,0.18)]",
    quote: "text-foreground/90",
    muted: "text-foreground/55",
    divider: "border-black/[0.08]",
    star: "fill-kola text-kola",
    avatar: "bg-kola text-white",
    icon: "text-kola/25",
  },
  {
    card: "bg-[#0A0A0A] text-white border-white/[0.12] shadow-[0_24px_55px_-20px_rgba(0,0,0,0.45)]",
    quote: "text-white/95",
    muted: "text-white/55",
    divider: "border-white/[0.12]",
    star: "fill-kola-dark text-kola-dark",
    avatar: "bg-kola text-white",
    icon: "text-white/15",
  },
  {
    card: "bg-kola text-white border-white/[0.18] shadow-[0_24px_55px_-20px_rgba(58,58,190,0.45)]",
    quote: "text-white",
    muted: "text-white/70",
    divider: "border-white/[0.18]",
    star: "fill-white text-white",
    avatar: "bg-[#0A0A0A] text-white",
    icon: "text-white/20",
  },
];

const STACK_OFFSETS = [
  { y: 0, x: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 30 },
  { y: 18, x: 14, scale: 0.96, rotate: 2.2, opacity: 0.94, zIndex: 20 },
  { y: 34, x: -10, scale: 0.92, rotate: -2, opacity: 0.86, zIndex: 10 },
];

export const TestimonialsSection = () => {
  const [active, setActive] = useState(0);
  const prev = () => setActive((i) => (i - 1 + VOICES.length) % VOICES.length);
  const next = () => setActive((i) => (i + 1) % VOICES.length);

  return (
    <Section id="testimonials" tone="grey" bleed>
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
          {/* Left: Asymmetric editorial heading, client switcher & deck controls */}
          <Reveal>
            <H2 className="max-w-[13ch]">What it's like to work with us.</H2>
            <Body className="mt-5 max-w-[38ch]">
              Long-term partnerships built on clear communication, reliable delivery, and measurable growth across every channel.
            </Body>

            {/* Client index quick-select */}
            <ul className={`mt-8 border-b ${line}`}>
              {VOICES.map((v, i) => {
                const isSelected = active === i;
                return (
                  <li key={v.name} className={`border-t ${line}`}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors"
                    >
                      <div className="flex min-w-0 items-baseline gap-3.5">
                        <span
                          className={`font-display text-[12px] font-semibold tabular-nums transition-colors ${
                            isSelected ? "text-kola" : "text-foreground/35 group-hover:text-foreground/70"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span
                          className={`truncate font-display text-[16px] font-medium transition-colors ${
                            isSelected ? "text-foreground" : "text-foreground/55 group-hover:text-foreground"
                          }`}
                        >
                          {v.name}
                        </span>
                      </div>
                      <span className="hidden truncate text-[12.5px] text-foreground/45 sm:block">
                        {v.role}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Deck controls */}
            <div className="mt-7 flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="keep-round flex h-10 w-10 items-center justify-center border border-black/[0.15] bg-white text-foreground transition-colors hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="keep-round flex h-10 w-10 items-center justify-center border border-black/[0.15] bg-white text-foreground transition-colors hover:border-kola hover:bg-kola hover:text-white"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </Reveal>

          {/* Right: Interactive Spring Card Stack */}
          <Reveal delay={0.08} className="pb-10 lg:pb-8">
            <div className="relative mx-auto h-[370px] w-full max-w-[580px] sm:h-[340px]">
              {VOICES.map((v, i) => {
                const pos = (i - active + VOICES.length) % VOICES.length;
                const slot = STACK_OFFSETS[pos];
                const theme = DECK_THEMES[i];
                const isFront = pos === 0;

                return (
                  <motion.article
                    key={v.name}
                    onClick={() => (isFront ? next() : setActive(i))}
                    initial={false}
                    animate={{
                      y: slot.y,
                      x: slot.x,
                      scale: slot.scale,
                      rotate: slot.rotate,
                      opacity: slot.opacity,
                    }}
                    whileHover={isFront ? { y: -4 } : undefined}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{ zIndex: slot.zIndex }}
                    className={`absolute inset-0 flex cursor-pointer select-none flex-col justify-between rounded-[24px] border p-7 md:p-9 ${theme.card}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star key={sIdx} size={14} className={theme.star} aria-hidden="true" />
                          ))}
                        </div>
                        <Quote size={26} strokeWidth={1.6} className={theme.icon} aria-hidden="true" />
                      </div>

                      <blockquote className={`mt-6 font-display text-[19px] font-medium leading-[1.42] tracking-[-0.02em] sm:text-[21px] ${theme.quote}`}>
                        “{v.quote}”
                      </blockquote>
                    </div>

                    <div className={`mt-6 flex items-center justify-between gap-4 border-t pt-5 ${theme.divider}`}>
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className={`keep-round flex h-10 w-10 shrink-0 items-center justify-center text-[12px] font-semibold tracking-wider ${theme.avatar}`}>
                          {initials(v.name)}
                        </span>
                        <div className="min-w-0">
                          <span className="block truncate text-[15px] font-semibold">{v.name}</span>
                          <span className={`block truncate text-[13px] ${theme.muted}`}>{v.role}</span>
                        </div>
                      </div>

                      <span className={`font-display text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums ${theme.muted}`}>
                        0{i + 1}
                      </span>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
};

const PlatformsVoices = () => (
  <>
    <PlatformsSection />
    <TestimonialsSection />
  </>
);

export default PlatformsVoices;
