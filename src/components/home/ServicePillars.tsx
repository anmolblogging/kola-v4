import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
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
import { Body, Reveal, Section, SectionHeader, TextLink } from "./ui";

type Service = { icon: LucideIcon; title: string; desc: string; tags: string[]; href: string };

const SERVICES: Service[] = [
  { icon: Globe, title: "Website Development", desc: "Fast, mobile-first websites built to rank and convert.", tags: ["WordPress", "Shopify", "Custom code"], href: "/services#web-dev" },
  { icon: Search, title: "SEO, AEO & GEO", desc: "Get found on Google and recommended by ChatGPT, Gemini and Perplexity.", tags: ["Technical SEO", "AI search", "Local SEO"], href: "/services#seo-aeo" },
  { icon: Target, title: "Performance Marketing", desc: "Google, Meta and LinkedIn ads built around cost per lead.", tags: ["Google Ads", "Meta Ads", "LinkedIn"], href: "/services#performance-marketing" },
  { icon: Magnet, title: "Lead Generation", desc: "Landing pages and funnels that turn traffic into enquiries.", tags: ["Landing pages", "Funnels", "CRO"], href: "/services#lead-gen" },
  { icon: Bot, title: "AI Automation", desc: "AI agents and workflows that reply to leads in seconds.", tags: ["Chatbots", "CRM", "WhatsApp"], href: "/services#ai-automation" },
  { icon: Megaphone, title: "Social Media", desc: "Instagram, LinkedIn and Facebook run as a growth channel.", tags: ["Strategy", "Reels", "Community"], href: "/services#social-media" },
  { icon: PenLine, title: "Content & Strategy", desc: "Blogs and website copy planned around what customers search for.", tags: ["Blogs", "Web copy", "Campaigns"], href: "/services#content-strategy" },
  { icon: Palette, title: "Brand Identity", desc: "Logos, colours and guidelines that make you recognisable.", tags: ["Logo", "Guidelines", "Print"], href: "/services#brand-identity" },
  { icon: Smartphone, title: "Mobile Apps", desc: "iOS and Android apps, from MVP to App Store launch.", tags: ["iOS", "Android", "MVP"], href: "/services#mobile-app-development" },
];

/* A flat list with hairline rules, like a table of contents: number, icon, name, detail, arrow. */
const ServicePillars = () => (
  <Section id="services" className="!pt-0">
    <SectionHeader
      eyebrow="Services"
      title="Everything your brand needs online, from one team."
      aside={
        <Link to="/services">
          <TextLink>Explore all services</TextLink>
        </Link>
      }
    />

    <ul className="border-t border-foreground">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        return (
          <li key={s.title} className="border-b border-foreground/20">
            <Reveal delay={(i % 3) * 0.04}>
              <Link
                to={s.href}
                className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[40px_56px_minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-x-4 md:gap-x-6 py-5 md:py-6"
              >
                <span className="hidden md:block text-[13px] font-semibold tabular-nums text-foreground/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="r-14 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center border border-foreground/20 transition-colors duration-300 group-hover:bg-foreground group-hover:text-[#ebebeb] group-hover:border-foreground">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[19px] md:text-[26px] font-bold leading-tight tracking-[-0.035em] transition-transform duration-300 md:group-hover:translate-x-1.5">
                    {s.title}
                  </span>
                  <Body className="mt-1 !text-[14px] !leading-[20px] md:hidden">{s.desc}</Body>
                </span>
                <span className="hidden md:block min-w-0">
                  <Body className="!text-[15px] !leading-[22px]">{s.desc}</Body>
                  <span className="mt-2.5 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span key={t} className="r-20 border border-foreground/20 px-2.5 py-0.5 text-[12px] font-medium text-foreground/70">
                        {t}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="keep-round flex h-10 w-10 items-center justify-center border border-foreground/25 transition-all duration-300 group-hover:bg-foreground group-hover:text-[#ebebeb] group-hover:border-foreground">
                  <ArrowUpRight size={17} />
                </span>
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  </Section>
);

export default ServicePillars;
