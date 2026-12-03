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
import { Arrow, Hi, Reveal, Section, SectionHeader, Tray, btn } from "./ui";

type Service = { icon: LucideIcon; title: string; desc: string; tags: string[]; href: string };

const SERVICES: Service[] = [
  { icon: Globe, title: "Website Development", desc: "Fast, mobile-first websites built to rank on Google and turn visitors into enquiries.", tags: ["WordPress", "Shopify", "Custom code"], href: "/services#web-dev" },
  { icon: Search, title: "SEO, AEO & GEO", desc: "Get found on Google and recommended by ChatGPT, Gemini and Perplexity.", tags: ["Technical SEO", "AI search", "Local SEO"], href: "/services#seo-aeo" },
  { icon: Target, title: "Performance Marketing", desc: "Google, Meta and LinkedIn campaigns built around your cost per lead.", tags: ["Google Ads", "Meta Ads", "LinkedIn"], href: "/services#performance-marketing" },
  { icon: Magnet, title: "Lead Generation", desc: "Landing pages, forms and follow-up funnels that turn traffic into enquiries.", tags: ["Landing pages", "Funnels", "CRO"], href: "/services#lead-gen" },
  { icon: Bot, title: "AI Automation", desc: "AI agents and workflows that connect your tools and reply to leads in seconds.", tags: ["Chatbots", "CRM", "WhatsApp"], href: "/services#ai-automation" },
  { icon: Megaphone, title: "Social Media", desc: "Instagram, LinkedIn and Facebook managed as a real growth channel.", tags: ["Strategy", "Reels", "Community"], href: "/services#social-media" },
  { icon: PenLine, title: "Content & Strategy", desc: "Blogs and website copy planned around what your customers search for.", tags: ["Blogs", "Web copy", "Campaigns"], href: "/services#content-strategy" },
  { icon: Palette, title: "Brand Identity", desc: "Logos, colours and guidelines that make your business instantly recognisable.", tags: ["Logo", "Guidelines", "Print"], href: "/services#brand-identity" },
  { icon: Smartphone, title: "Mobile Apps", desc: "iOS and Android apps for real users, from MVP to App Store launch.", tags: ["iOS", "Android", "MVP"], href: "/services#mobile-app-development" },
];

const ServicePillars = () => (
  <Section id="services">
    <SectionHeader
      chip="Services"
      title={
        <>
          Everything your brand needs online, <Hi>from one team.</Hi>
        </>
      }
      intro="Websites, search, ads and automation under one roof, so nothing gets lost between agencies."
    />

    <Tray>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-3">
        {SERVICES.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.title}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Link
                  to={s.href}
                  className="r-20 group flex h-full flex-col bg-white card-shadow p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_40px_-24px_rgba(16,16,24,0.3)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="r-14 flex h-12 w-12 items-center justify-center bg-kola-soft text-kola transition-colors duration-300 group-hover:bg-kola group-hover:text-white">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-foreground/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-kola"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-[23px] text-foreground/60">{s.desc}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                    {s.tags.map((t) => (
                      <li key={t} className="r-20 bg-[#f3f3f5] px-2.5 py-1 text-[12px] font-medium text-foreground/65">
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
    </Tray>

    <Reveal className="mt-8 flex justify-center">
      <Link to="/services" className={btn.dark}>
        Explore all services
        <Arrow />
      </Link>
    </Reveal>
  </Section>
);

export default ServicePillars;
