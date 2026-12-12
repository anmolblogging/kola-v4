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

type P = { icon: IconType; name: string; desc: string; color: string };
const p = (icon: IconType, name: string, desc: string, color: string): P => ({ icon, name, desc, color });

const GROUPS: { title: string; items: P[] }[] = [
  {
    title: "Websites & stores",
    items: [
      p(SiWordpress, "WordPress", "Flexible CMS built to scale and rank.", "#21759B"),
      p(SiShopify, "Shopify", "Conversion-ready stores that sell.", "#7AB55C"),
      p(SiWoocommerce, "WooCommerce", "Open-source ecommerce on WordPress.", "#96588A"),
      p(SiWebflow, "Webflow", "Visual development without limits.", "#146EF5"),
      p(SiFramer, "Framer", "Design and ship interactive sites.", "#0055FF"),
      p(SiFigma, "Figma", "Leading collaborative design tool.", "#F24E1E"),
      p(SiCanva, "Canva", "Fast brand assets at scale.", "#00C4CC"),
    ],
  },
  {
    title: "Custom builds",
    items: [
      p(SiReact, "React", "Component UIs that feel instant.", "#149ECA"),
      p(SiNextdotjs, "Next.js", "Production-grade web applications.", "#111111"),
      p(SiTailwindcss, "Tailwind CSS", "Utility-first design system.", "#06B6D4"),
      p(SiTypescript, "TypeScript", "Type-safe, maintainable code.", "#3178C6"),
      p(SiNodedotjs, "Node.js", "Server-side JavaScript at scale.", "#5FA04E"),
      p(SiPython, "Python", "Backend logic and automation.", "#3776AB"),
      p(SiSupabase, "Supabase", "Open-source Firebase alternative.", "#3FCF8E"),
    ],
  },
  {
    title: "Search & ads",
    items: [
      p(SiGoogleanalytics, "Google Analytics", "Measure what actually matters.", "#E37400"),
      p(SiGooglesearchconsole, "Search Console", "Visibility straight from Google.", "#458CF5"),
      p(SiGoogletagmanager, "Tag Manager", "Tracking without the bloat.", "#246FDB"),
      p(SiGoogleads, "Google Ads", "Paid search that converts.", "#4285F4"),
      p(SiMeta, "Meta Ads", "Social campaigns that scale.", "#0467DF"),
      p(SiSemrush, "Semrush", "SEO insights and competitor data.", "#FF642D"),
    ],
  },
  {
    title: "Automation & hosting",
    items: [
      p(SiHubspot, "HubSpot", "CRM and growth automation.", "#FF7A59"),
      p(SiZapier, "Zapier", "Connect your tools, remove the work.", "#FF4F00"),
      p(SiVercel, "Vercel", "Frontend deployment at the edge.", "#111111"),
      p(SiCloudflare, "Cloudflare", "Fast, secure, always online.", "#F38020"),
    ],
  },
];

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
  <Section id="techstack" tone="grey">
    <SectionHeader
      chip="Tech stack"
      title="The tools we build with."
      intro="We pick the stack that suits your business, not the one we happen to know."
    />

    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="divide-y divide-foreground/[0.12]"
    >
      {GROUPS.map((g, gi) => (
        <motion.div
          key={g.title}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: gi * 0.08 }}
          className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-[200px_1fr] lg:gap-8"
        >
          <dt className="font-display text-[17px] font-medium leading-snug tracking-[-0.02em] text-foreground self-start">
            {g.title}
          </dt>
          <dd>
            <ul className="grid grid-cols-1 gap-3">
              {g.items.map(({ icon: Icon, name, desc, color }, ii) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: ii * 0.04 }}
                  viewport={{ once: true, margin: "-20px" }}
                  className="flex items-center gap-4"
                >
                  <div className="r-14 flex h-10 w-10 shrink-0 items-center justify-center border border-foreground/15 bg-transparent text-foreground/70">
                    <Icon size={18} color={color} className="shrink-0" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <span className="text-[14px] font-medium text-foreground truncate">{name}</span>
                    <span className="text-[12.5px] leading-[1.5] text-foreground/50 truncate">{desc}</span>
                  </div>
                </motion.li>
              ))}
            </ul>
          </dd>
        </motion.div>
      ))}
    </motion.div>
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
