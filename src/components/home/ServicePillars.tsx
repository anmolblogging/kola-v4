import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  FileText,
  MousePointerClick,
  Radar,
  Share2,
  SwatchBook,
  TabletSmartphone,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { Arrow, Hi, Reveal, Section, SectionHeader, btn, line } from "./ui";

type Service = {
  icon: LucideIcon;
  title: string;
  tagline: string;
  desc: string;
  tags: string[];
  href: string;
};

const SERVICES: Service[] = [
  {
    icon: Code2,
    title: "Website Development",
    tagline: "Fast, conversion-focused WordPress, Shopify & custom sites.",
    desc: "Custom-coded, WordPress and Shopify websites built to load fast, rank on Google and turn visitors into enquiries.",
    tags: ["WordPress", "Shopify", "Custom code", "Mobile-first"],
    href: "/services/website-development",
  },
  {
    icon: Radar,
    title: "SEO, AEO & GEO",
    tagline: "Rank on Google & get cited by ChatGPT, Gemini & Perplexity.",
    desc: "Get found on Google and recommended by AI tools with technical SEO, answer engine and generative engine optimisation.",
    tags: ["Technical SEO", "AI search", "Local SEO", "Content"],
    href: "/services/seo-aeo-geo",
  },
  {
    icon: TrendingUp,
    title: "Performance Marketing",
    tagline: "ROI-driven Google, Meta & LinkedIn ad campaigns.",
    desc: "ROI-focused Google Ads, Meta Ads and LinkedIn campaigns built around measurable results and conversion tracking.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn", "Tracking"],
    href: "/services/performance-marketing",
  },
  {
    icon: MousePointerClick,
    title: "Lead Generation & CRO",
    tagline: "High-converting landing pages, forms & follow-up funnels.",
    desc: "Turn traffic into qualified leads with high-converting landing pages, forms and follow-up funnels tested at every step.",
    tags: ["Landing pages", "Funnels", "Forms", "CRO"],
    href: "/services/lead-generation",
  },
  {
    icon: Cpu,
    title: "AI Automation",
    tagline: "AI agents, WhatsApp bots & CRM workflow automation.",
    desc: "Put repetitive work on autopilot with AI agents, chatbots and automated workflows connecting your CRM, email and WhatsApp.",
    tags: ["AI agents", "Chatbots", "CRM", "WhatsApp"],
    href: "/services/ai-automation",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    tagline: "Content calendars, reels & audience growth channels.",
    desc: "Instagram, LinkedIn and Facebook managed as a growth channel through strategy, content calendars, reels and community.",
    tags: ["Strategy", "Reels", "Calendars", "Community"],
    href: "/services/social-media-marketing",
  },
  {
    icon: FileText,
    title: "Content & Strategy",
    tagline: "Search-backed blogs, web copy & campaign messaging.",
    desc: "SEO blog posts, website copy and campaign content planned around what your customers actually search for and ask.",
    tags: ["Blogs", "Web copy", "Campaigns"],
    href: "/services/content-strategy",
  },
  {
    icon: SwatchBook,
    title: "Brand Identity & Design",
    tagline: "Distinctive logos, typography & visual systems.",
    desc: "Logos, colour systems, typography and brand guidelines that make your business instantly recognisable everywhere.",
    tags: ["Logo", "Colour & type", "Guidelines", "Print"],
    href: "/services/brand-identity",
  },
  {
    icon: TabletSmartphone,
    title: "Mobile App Development",
    tagline: "iOS & Android apps from MVP to App Store launch.",
    desc: "iOS and Android apps built for real users, from MVP to full launch with backend, analytics and App Store support.",
    tags: ["iOS", "Android", "MVP", "App Store"],
    href: "/services/mobile-app-development",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

const ServicePillars = () => {
  const [active, setActive] = useState(0);
  const current = SERVICES[active];
  const CurrentIcon = current.icon;

  return (
    <Section id="services" tone="white">
      <SectionHeader
        chip="Services"
        titleClassName="max-w-none lg:text-[clamp(2rem,3.5vw,3.05rem)]"
        title={
          <>
            Everything your brand needs
            <br className="hidden lg:inline" />{" "}
            <Hi>online, from one team.</Hi>
          </>
        }
        intro="Hover or tap any capability to preview what's included. Every service is built to work together under one strategy."
        action={
          <Link to="/services" className={btn.outline}>
            Explore all services
            <Arrow />
          </Link>
        }
      />

      <Reveal>
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l ${line}`}>
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const on = i === active;
            return (
              <Link
                key={s.title}
                to={s.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group relative flex items-start gap-4 border-r border-b ${line} px-5 py-4 md:px-6 md:py-5 transition-colors duration-200 ${
                  on ? "bg-[#f5f4ff]" : "hover:bg-[#f9f9fc]"
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-200 ${
                    on ? "bg-kola text-white" : "bg-kola/[0.08] text-kola group-hover:bg-kola group-hover:text-white"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`font-display text-[17px] md:text-[18px] font-medium leading-tight tracking-[-0.025em] transition-colors ${
                        on ? "text-kola" : "text-foreground group-hover:text-kola"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] font-medium tabular-nums text-foreground/35">{num(i)}</span>
                      <ArrowUpRight
                        size={15}
                        className={`transition-all duration-200 ${
                          on
                            ? "translate-x-0.5 -translate-y-0.5 text-kola opacity-100"
                            : "text-foreground/30 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kola group-hover:opacity-100"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-1 text-[13.5px] text-foreground/60">{s.tagline}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Live spotlight bar for the active service */}
        <div className={`mt-4 border ${line} bg-[#f7f7fb] px-5 py-4 md:px-6`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <CurrentIcon size={18} className="mt-1 shrink-0 text-kola" aria-hidden="true" />
                <p className="text-[14px] leading-[22px] text-foreground/75">{current.desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {current.tags.map((t) => (
                  <span
                    key={t}
                    className="r-20 border border-foreground/[0.12] bg-white px-2.5 py-0.5 text-[11.5px] font-medium text-foreground/70"
                  >
                    {t}
                  </span>
                ))}
                <Link
                  to={current.href}
                  className="ml-1 inline-flex items-center gap-1 text-[13px] font-semibold text-kola hover:underline"
                >
                  Details
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </Section>
  );
};

export default ServicePillars;
