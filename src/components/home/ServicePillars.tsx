import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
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
import { Arrow, Hi, Reveal, Section, SectionHeader, Tray, btn } from "./ui";

type Service = { icon: LucideIcon; title: string; desc: string; tags: string[]; href: string };

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Custom-coded, WordPress and Shopify websites built to load fast, rank on Google and turn visitors into enquiries. Every site is mobile-first, SEO-ready and designed around your business goals, not a template.",
    tags: ["WordPress", "Shopify", "Custom code", "Mobile-first"],
    href: "/services#web-dev",
  },
  {
    icon: Search,
    title: "SEO, AEO & GEO",
    desc: "Get found on Google and recommended by AI tools like ChatGPT, Gemini and Perplexity. We combine technical SEO, answer engine optimisation and generative engine optimisation to keep your visibility growing.",
    tags: ["Technical SEO", "AI search", "Local SEO", "Content"],
    href: "/services#seo-aeo",
  },
  {
    icon: Target,
    title: "Performance Marketing",
    desc: "ROI-focused Google Ads, Meta Ads and LinkedIn campaigns built around measurable results. We handle targeting, creative and conversion tracking, then keep optimising your budget.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn", "Tracking"],
    href: "/services#performance-marketing",
  },
  {
    icon: Magnet,
    title: "Lead Generation & Conversion",
    desc: "Turn traffic into qualified leads. We build high-converting landing pages, forms and follow-up funnels, then test every step so more visitors become enquiries.",
    tags: ["Landing pages", "Funnels", "Forms", "CRO"],
    href: "/services#lead-gen",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "Put repetitive work on autopilot. We build AI agents, chatbots and automated workflows that connect your CRM, email, WhatsApp and internal tools, and reply to leads in seconds.",
    tags: ["AI agents", "Chatbots", "CRM", "WhatsApp"],
    href: "/services#ai-automation",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    desc: "Instagram, LinkedIn and Facebook managed as a growth channel. Strategy, content calendars, reels and community management that build an audience which knows and trusts your brand.",
    tags: ["Strategy", "Reels", "Calendars", "Community"],
    href: "/services#social-media",
  },
  {
    icon: PenLine,
    title: "Content Creation & Strategy",
    desc: "SEO blog posts, website copy and campaign content planned around what your customers actually search for. Every piece is written to rank and answer real questions.",
    tags: ["Blogs", "Web copy", "Campaigns"],
    href: "/services#content-strategy",
  },
  {
    icon: Palette,
    title: "Brand Identity & Design",
    desc: "Logos, colour systems, typography and brand guidelines that make your business instantly recognisable and consistent across your website, social media and print.",
    tags: ["Logo", "Colour & type", "Guidelines", "Print"],
    href: "/services#brand-identity",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "iOS and Android apps built for real users, from MVP to full launch. We design, develop and publish, with the backend, analytics and App Store support you need after go-live.",
    tags: ["iOS", "Android", "MVP", "App Store"],
    href: "/services#mobile-app-development",
  },
];

const Tags = ({ tags, dark = false }: { tags: string[]; dark?: boolean }) => (
  <ul className="flex flex-wrap gap-1.5">
    {tags.map((t) => (
      <li
        key={t}
        className={`r-20 px-3 py-1 text-[12.5px] font-medium ${dark ? "bg-white/10 text-white/85" : "bg-[#f3f3f5] text-foreground/70"}`}
      >
        {t}
      </li>
    ))}
  </ul>
);

/* Pick a service on the left, read about it on the right. On phones each row opens in place. */
const ServicePillars = () => {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];
  const CurrentIcon = current.icon;

  return (
    <Section id="services">
      <SectionHeader
        chip="Services"
        title={
          <>
            Everything your brand needs online, <Hi>from one team.</Hi>
          </>
        }
        intro="Pick a service to see what's included."
      />

      <Reveal>
        <Tray>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-2 md:gap-3">
            {/* List */}
            <ul className="r-20 bg-white card-shadow p-2">
              {SERVICES.map((s, i) => {
                const Icon = s.icon;
                const on = i === active;
                return (
                  <li key={s.title}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setActive(i)}
                      aria-expanded={on}
                      className={`r-14 group flex w-full items-center gap-3.5 px-3 py-3 text-left transition-colors duration-200 ${
                        on ? "bg-[#f3f3f7]" : "hover:bg-[#f7f7f9]"
                      }`}
                    >
                      <span
                        className={`r-12 flex h-10 w-10 shrink-0 items-center justify-center transition-colors duration-200 ${
                          on ? "bg-kola text-white" : "bg-kola-soft text-kola"
                        }`}
                      >
                        <Icon size={19} strokeWidth={1.8} />
                      </span>
                      <span className="flex-1 font-display text-[17px] md:text-[18px] font-medium tracking-[-0.02em]">{s.title}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-foreground/40 transition-transform duration-300 lg:-rotate-90 ${on ? "rotate-180 lg:!-rotate-90 lg:text-kola" : ""}`}
                      />
                    </button>
                    {/* Phone: details open under the row */}
                    <div className={`grid transition-[grid-template-rows] duration-300 ease-out lg:hidden ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className="overflow-hidden">
                        <div className="px-3 pb-4 pt-1">
                          <p className="text-[15px] leading-[23px] text-foreground/65">{s.desc}</p>
                          <div className="mt-3.5">
                            <Tags tags={s.tags} />
                          </div>
                          <Link to={s.href} className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-kola">
                            Learn more <Arrow />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            {/* Detail panel (desktop) */}
            <div className="r-20 kola-panel relative hidden min-h-[520px] overflow-hidden p-10 text-white lg:flex lg:flex-col">
              <CurrentIcon
                size={340}
                strokeWidth={0.6}
                className="pointer-events-none absolute -bottom-16 -right-16 text-white/[0.07]"
                aria-hidden="true"
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex flex-1 flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="r-14 flex h-14 w-14 items-center justify-center bg-white text-foreground">
                      <CurrentIcon size={26} strokeWidth={1.7} />
                    </span>
                    <span className="font-display text-[15px] font-medium tabular-nums text-white/50">
                      {String(active + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-[36px] font-medium leading-[1.05] tracking-[-0.04em]">{current.title}</h3>
                  <p className="mt-4 max-w-[46ch] text-[16px] leading-[26px] text-white/70">{current.desc}</p>
                  <div className="mt-6">
                    <Tags tags={current.tags} dark />
                  </div>
                  <Link to={current.href} className={`${btn.light} mt-auto self-start`}>
                    Learn more
                    <Arrow />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Tray>
      </Reveal>

      <Reveal className="mt-8 flex justify-center">
        <Link to="/services" className={btn.dark}>
          Explore all services
          <Arrow />
        </Link>
      </Reveal>
    </Section>
  );
};

export default ServicePillars;
