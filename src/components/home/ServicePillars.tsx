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
import { Arrow, Reveal, Section, SectionHeader, btn, line } from "./ui";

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

/* Nine services in an open architectural hairline grid directly on the white band. */
const ServicePillars = () => (
  <Section id="services" tone="white">
    <SectionHeader
      chip="Services"
      title="Everything your brand needs online, from one team."
      intro="Websites, search, ads and automation under one roof, so nothing gets lost between agencies."
    />

    <ul className={`grid grid-cols-1 border-b ${line} sm:grid-cols-2 lg:grid-cols-3`}>
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <li
            key={s.title}
            className={`border-t ${line} ${i % 2 === 1 ? "sm:border-l" : ""} lg:border-l-0 ${
              i % 3 !== 0 ? "lg:border-l" : ""
            }`}
          >
            <Reveal delay={(i % 3) * 0.06} className="h-full">
              <Link
                to={s.href}
                className="group flex h-full flex-col p-6 transition-colors duration-200 hover:bg-[#FAF9F6] md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[13px] font-medium tabular-nums text-kola">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={18} strokeWidth={1.65} className="text-foreground/55 transition-colors duration-200 group-hover:text-kola" aria-hidden="true" />
                  </div>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.65}
                    aria-hidden="true"
                    className="shrink-0 text-foreground/35 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola"
                  />
                </div>

                <h3 className="mt-7 font-display text-[22px] font-medium leading-[1.12] tracking-[-0.035em] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-kola md:text-[24px]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[23px] text-foreground/65">{s.tagline}</p>

                <p className="mt-auto hidden pt-6 text-[12.5px] font-medium tracking-[0.01em] text-foreground/45 sm:block">
                  {s.tags.slice(0, 3).join(" · ")}
                </p>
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
