import { Link } from "react-router-dom";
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

/* Nine tiles in a hairline grid. Each tile is one link to that service's page;
   on hover it fills indigo so the grid feels alive. No picking, no panels. */
const ServicePillars = () => (
  <Section id="services" tone="white">
    <SectionHeader
      chip="Services"
      title={
        <>
          Everything your brand needs online, <Hi>from one team.</Hi>
        </>
      }
      intro="Websites, search, ads and automation under one roof. Pick a service to see what's included."
    />

    <Reveal>
      <ul className={`grid grid-cols-1 border-l border-t ${line} sm:grid-cols-2 lg:grid-cols-3`}>
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.title} className={`border-b border-r ${line}`}>
              <Link
                to={s.href}
                className="group relative flex h-full min-h-[232px] flex-col overflow-hidden p-6 transition-colors duration-300 hover:bg-kola hover:text-white md:min-h-[268px] md:p-8"
              >
                <Icon
                  size={150}
                  strokeWidth={0.7}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-8 text-foreground/[0.04] transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-white/[0.12]"
                />
                <div className="relative flex items-center justify-between">
                  <span className="r-12 flex h-11 w-11 items-center justify-center bg-kola-soft text-kola transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="flex items-center gap-3">
                    <span className="font-display text-[13px] font-medium tabular-nums text-foreground/40 transition-colors duration-300 group-hover:text-white/60">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className="text-foreground/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    />
                  </span>
                </div>

                <h3 className="relative mt-8 font-display text-[23px] font-medium leading-[1.1] tracking-[-0.035em] md:mt-10 md:text-[26px]">
                  {s.title}
                </h3>
                <p className="relative mt-2.5 max-w-[34ch] text-[15px] leading-[23px] text-foreground/60 transition-colors duration-300 group-hover:text-white/80">
                  {s.tagline}
                </p>

                <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-6">
                  {s.tags.slice(0, 3).map((t) => (
                    <li
                      key={t}
                      className="r-20 border border-foreground/15 px-2.5 py-1 text-[12px] font-medium text-foreground/65 transition-colors duration-300 group-hover:border-white/30 group-hover:text-white/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </Reveal>

    <Reveal className="mt-10 flex justify-center md:mt-12">
      <Link to="/services" className={btn.dark}>
        Explore all services
        <Arrow />
      </Link>
    </Reveal>
  </Section>
);

export default ServicePillars;
