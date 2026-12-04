import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  ArrowRight,
  ChevronDown,
  Globe,
  Magnet,
  Megaphone,
  Palette,
  PenLine,
  Search,
  Smartphone,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Arrow, Hi, Reveal, Section, SectionHeader, TextLink, btn, line } from "./ui";

type Service = { icon: LucideIcon; title: string; desc: string; tags: string[]; href: string };

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Custom-coded, WordPress and Shopify websites built to load fast, rank on Google and turn visitors into enquiries. Every site is mobile-first, SEO-ready and designed around your business goals, not a template.",
    tags: ["WordPress", "Shopify", "Custom code", "Mobile-first"],
    href: "/services/website-development",
  },
  {
    icon: Search,
    title: "SEO, AEO & GEO",
    desc: "Get found on Google and recommended by AI tools like ChatGPT, Gemini and Perplexity. We combine technical SEO, answer engine optimisation and generative engine optimisation to keep your visibility growing.",
    tags: ["Technical SEO", "AI search", "Local SEO", "Content"],
    href: "/services/seo-aeo-geo",
  },
  {
    icon: Target,
    title: "Performance Marketing",
    desc: "ROI-focused Google Ads, Meta Ads and LinkedIn campaigns built around measurable results. We handle targeting, creative and conversion tracking, then keep optimising your budget.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn", "Tracking"],
    href: "/services/performance-marketing",
  },
  {
    icon: Magnet,
    title: "Lead Generation & Conversion",
    desc: "Turn traffic into qualified leads. We build high-converting landing pages, forms and follow-up funnels, then test every step so more visitors become enquiries.",
    tags: ["Landing pages", "Funnels", "Forms", "CRO"],
    href: "/services/lead-generation",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Put repetitive work on autopilot. We build AI agents, chatbots and automated workflows that connect your CRM, email, WhatsApp and internal tools, and reply to leads in seconds.",
    tags: ["AI agents", "Chatbots", "CRM", "WhatsApp"],
    href: "/services/ai-automation",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    desc: "Instagram, LinkedIn and Facebook managed as a growth channel. Strategy, content calendars, reels and community management that build an audience which knows and trusts your brand.",
    tags: ["Strategy", "Reels", "Calendars", "Community"],
    href: "/services/social-media-marketing",
  },
  {
    icon: PenLine,
    title: "Content Creation & Strategy",
    desc: "SEO blog posts, website copy and campaign content planned around what your customers actually search for. Every piece is written to rank and answer real questions.",
    tags: ["Blogs", "Web copy", "Campaigns"],
    href: "/services/content-strategy",
  },
  {
    icon: Palette,
    title: "Brand Identity & Design",
    desc: "Logos, colour systems, typography and brand guidelines that make your business instantly recognisable and consistent across your website, social media and print.",
    tags: ["Logo", "Colour & type", "Guidelines", "Print"],
    href: "/services/brand-identity",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "iOS and Android apps built for real users, from MVP to full launch. We design, develop and publish, with the backend, analytics and App Store support you need after go-live.",
    tags: ["iOS", "Android", "MVP", "App Store"],
    href: "/services/mobile-app-development",
  },
];

const Tags = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {tags.map((t) => (
      <li key={t} className="r-20 border border-foreground/15 px-2.5 py-1 text-[12.5px] font-medium text-foreground/75">
        {t}
      </li>
    ))}
  </ul>
);

const num = (i: number) => String(i + 1).padStart(2, "0");

/* Pick a service name on the left, read about it on the right as open text.
   On phones each row opens in place. */
const ServicePillars = () => {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];
  const CurrentIcon = current.icon;

  return (
    <Section id="services" tone="white">
      <SectionHeader
        chip="Services"
        title={
          <>
            Everything your brand needs online, <Hi>from one team.</Hi>
          </>
        }
        intro="Pick a service to see what's included."
        action={
          <Link to="/services" className={btn.outline}>
            Explore all services
            <Arrow />
          </Link>
        }
      />

      <Reveal className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
        {/* Names */}
        <ul className={`border-b ${line}`}>
          {SERVICES.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title} className={`border-t ${line}`}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={on}
                  className="group flex w-full items-center gap-4 py-4 text-left md:gap-6 md:py-5 lg:pr-10"
                >
                  <span
                    className={`w-6 shrink-0 text-[13px] font-medium tabular-nums transition-colors duration-200 ${
                      on ? "text-kola" : "text-foreground/40"
                    }`}
                  >
                    {num(i)}
                  </span>
                  <span
                    className={`min-w-0 flex-1 font-display text-[clamp(1.25rem,2.5vw,2rem)] font-medium leading-[1.12] tracking-[-0.035em] transition-[color,transform] duration-300 ${
                      on ? "text-kola lg:translate-x-1" : "text-foreground group-hover:text-kola"
                    }`}
                  >
                    {s.title}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 transition-transform duration-300 lg:hidden ${on ? "rotate-180 text-kola" : "text-foreground/40"}`}
                    aria-hidden="true"
                  />
                  <ArrowRight
                    size={20}
                    className={`hidden shrink-0 text-kola transition-all duration-300 lg:block ${
                      on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {/* Phone: details open under the row */}
                <div className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className={`overflow-hidden transition-[visibility] duration-300 ${on ? "visible" : "invisible"}`}>
                    <div className="pb-6 pl-10 md:pl-12">
                      <p className="max-w-[56ch] text-[15px] leading-[24px] text-foreground/65">{s.desc}</p>
                      <div className="mt-4">
                        <Tags tags={s.tags} />
                      </div>
                      <Link to={s.href} className="mt-5 inline-block">
                        <TextLink>View service</TextLink>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Detail (desktop): open text beside the list, divided by one hairline */}
        <div className={`hidden border-l ${line} lg:block lg:pl-14 xl:pl-20`}>
          <div className="sticky top-32 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between">
                  <CurrentIcon size={44} strokeWidth={1.4} className="text-kola" aria-hidden="true" />
                  <span className="text-[13px] font-medium tabular-nums text-foreground/45">
                    {num(active)} / {num(SERVICES.length - 1)}
                  </span>
                </div>
                <h3 className="mt-9 font-display text-[clamp(2.25rem,3.8vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.045em] text-balance">
                  {current.title}
                </h3>
                <p className="mt-6 max-w-[46ch] text-[17px] leading-[28px] text-foreground/65">{current.desc}</p>
                <div className="mt-7">
                  <Tags tags={current.tags} />
                </div>
                <Link to={current.href} className="mt-10 inline-block">
                  <TextLink>View service</TextLink>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Reveal>
    </Section>
  );
};

export default ServicePillars;
