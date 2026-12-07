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
import { Arrow, Hi, Reveal, Section, SectionHeader, btn } from "./ui";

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

/* Nine cards, same card style as the About numbers. Each card is one link to that
   service's page. On hover the card turns indigo and lifts slightly. */
const ServicePillars = () => (
  <Section id="services" tone="white">
    <SectionHeader
      chip="Services"
      title={
        <>
          Everything your brand needs online, <Hi>from one team.</Hi>
        </>
      }
      intro="Websites, search, ads and automation under one roof, so nothing gets lost between agencies."
    />

    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title}>
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <Link
                to={s.href}
                className="svc-card r-14 group relative flex h-full flex-col border border-foreground/[0.09] bg-[#f7f7f9] p-6 transition-all duration-300 hover:-translate-y-1 md:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="svc-icon r-12 flex h-12 w-12 items-center justify-center bg-white text-kola transition-colors duration-300">
                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="svc-arrow keep-round flex h-9 w-9 items-center justify-center border border-foreground/15 text-foreground/50 transition-all duration-300">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>

                <span className="svc-muted mt-5 sm:mt-8 font-display text-[13px] font-medium tabular-nums text-foreground/40 transition-colors duration-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1.5 font-display text-[23px] font-medium leading-[1.12] tracking-[-0.035em] md:text-[25px]">
                  {s.title}
                </h3>
                <p className="svc-body mt-2.5 text-[15px] leading-[23px] text-foreground/65 transition-colors duration-300">{s.tagline}</p>

                <ul className="mt-auto hidden flex-wrap gap-1.5 pt-6 sm:flex">
                  {s.tags.slice(0, 3).map((t) => (
                    <li
                      key={t}
                      className="svc-tag r-20 border border-foreground/[0.12] bg-white px-2.5 py-1 text-[12px] font-medium text-foreground/70 transition-colors duration-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>

    <Reveal className="mt-10 flex justify-center md:mt-12">
      <Link to="/services" className={btn.dark}>
        Explore all services
        <Arrow />
      </Link>
    </Reveal>
  </Section>
);

export default ServicePillars;
