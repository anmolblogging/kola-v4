import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { useState } from "react";
import { Body, Chip, H2, Hi, Reveal, Section, SectionHeader, line } from "./ui";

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

const ALL = GROUPS.flatMap((g) => g.items.map((item) => ({ ...item, group: g.title })));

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

/* A wall of the 24 tools, each with its logo and name. Pick a category on the left
   and its tools light up while the rest step back. */
export const PlatformsSection = () => {
  const [active, setActive] = useState<string | null>(null);
  const tabs = [{ title: "All tools", key: null as string | null, count: ALL.length }].concat(
    GROUPS.map((g) => ({ title: g.title, key: g.title as string | null, count: g.items.length })),
  );

  return (
    <Section id="platforms" tone="grey">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <Chip>Platforms & tools</Chip>
            <H2 className="mt-5">
              The platforms we work with <Hi>every day.</Hi>
            </H2>
            <Body className="mt-5 max-w-[40ch]">
              We pick the stack that suits your business, not the one we happen to know.
            </Body>
          </Reveal>

          <ul className={`no-scrollbar mt-8 flex gap-2 overflow-x-auto lg:mt-10 lg:flex-col lg:gap-0 lg:border-t ${line}`}>
            {tabs.map((t) => {
              const on = active === t.key;
              return (
                <li key={t.title} className={`shrink-0 lg:border-b ${line}`}>
                  <button
                    type="button"
                    onClick={() => setActive(t.key)}
                    onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(t.key)}
                    aria-pressed={on}
                    className={`r-20 lg:!rounded-none flex w-full items-center justify-between gap-4 whitespace-nowrap border px-4 py-2 text-left text-[14px] font-medium transition-colors duration-200 lg:border-0 lg:px-0 lg:py-3.5 lg:text-[17px] ${
                      on
                        ? "border-kola bg-kola text-white lg:bg-transparent lg:text-kola"
                        : "border-foreground/15 text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`hidden h-2 w-2 lg:block ${on ? "bg-kola" : "bg-foreground/15"}`} aria-hidden="true" />
                      {t.title}
                    </span>
                    <span className={`hidden font-display text-[13px] tabular-nums lg:block ${on ? "text-kola" : "text-foreground/40"}`}>
                      {String(t.count).padStart(2, "0")}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <Reveal delay={0.08}>
          <ul className={`grid grid-cols-3 border-l border-t ${line} sm:grid-cols-4`}>
            {ALL.map(({ icon: Icon, name, color, group }) => {
              const dim = active !== null && active !== group;
              return (
                <li
                  key={name}
                  className={`group flex aspect-square flex-col items-center justify-center gap-3 border-b border-r ${line} px-2 text-center transition-all duration-300 hover:bg-white ${
                    dim ? "opacity-25" : "opacity-100"
                  } ${active === group ? "bg-white" : ""}`}
                >
                  <Icon
                    color={color}
                    aria-hidden="true"
                    className="h-8 w-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 md:h-9 md:w-9"
                  />
                  <span className="text-[12.5px] font-medium leading-tight text-foreground/75 md:text-[14px]">{name}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
};

export const TestimonialsSection = () => (
    <Section id="testimonials" tone="grey">
      <SectionHeader
        chip="Client words"
        title={
          <>
            What it's like <Hi>to work with us.</Hi>
          </>
        }
        intro="Long-term partnerships built on clear communication, reliable delivery, and measurable growth across every channel."
      />
      <ul className={`grid grid-cols-1 border-t ${line} md:grid-cols-3`}>
        {VOICES.map((v, i) => (
          <li
            key={v.name}
            className={`${line} py-9 md:py-10 ${i > 0 ? "border-t md:border-l md:border-t-0 md:pl-8 lg:pl-10" : ""} ${
              i < 2 ? "md:pr-8 lg:pr-10" : ""
            }`}
          >
            <Reveal delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col">
                <span className="block h-9 font-display text-[84px] font-semibold leading-[0.85] text-kola" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-6 mb-10 text-[18px] leading-[29px] tracking-[-0.012em] text-foreground/85 lg:text-[19px] lg:leading-[30px]">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-auto">
                  <span className="block text-[15.5px] font-semibold">{v.name}</span>
                  <span className="mt-1 block text-[14px] text-foreground/55">{v.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
);

const PlatformsVoices = () => (
  <>
    <PlatformsSection />
    <TestimonialsSection />
  </>
);

export default PlatformsVoices;
