import { Link } from "react-router-dom";
import {
  ArrowRight,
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
import { ArrowDot, Container, Eyebrow, Heading, Reveal, btnPrimary, arrowNudge } from "./ui";

type Service = { icon: LucideIcon; title: string; desc: string; tags: string[]; href: string };

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Fast, mobile-first websites built to rank and convert.",
    tags: ["WordPress", "Shopify", "Custom code"],
    href: "/services#web-dev",
  },
  {
    icon: Search,
    title: "SEO, AEO & GEO",
    desc: "Get found on Google and recommended by ChatGPT, Gemini and Perplexity.",
    tags: ["Technical SEO", "AI search", "Local"],
    href: "/services#seo-aeo",
  },
  {
    icon: Target,
    title: "Performance Marketing",
    desc: "Google, Meta and LinkedIn ads built around cost per lead.",
    tags: ["Google Ads", "Meta Ads", "LinkedIn"],
    href: "/services#performance-marketing",
  },
  {
    icon: Magnet,
    title: "Lead Generation & Conversion",
    desc: "Landing pages and funnels that turn traffic into enquiries.",
    tags: ["Landing pages", "Funnels", "CRO"],
    href: "/services#lead-gen",
  },
  {
    icon: Bot,
    title: "AI Automation",
    desc: "AI agents and workflows that reply to leads in seconds.",
    tags: ["Chatbots", "CRM", "WhatsApp"],
    href: "/services#ai-automation",
  },
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    desc: "Instagram, LinkedIn and Facebook run as a growth channel.",
    tags: ["Strategy", "Reels", "Community"],
    href: "/services#social-media",
  },
  {
    icon: PenLine,
    title: "Content Creation & Strategy",
    desc: "Blogs and website copy planned around what customers search for.",
    tags: ["Blogs", "Web copy", "Campaigns"],
    href: "/services#content-strategy",
  },
  {
    icon: Palette,
    title: "Brand Identity & Design",
    desc: "Logos, colours and guidelines that make you recognisable.",
    tags: ["Logo", "Guidelines", "Print"],
    href: "/services#brand-identity",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "iOS and Android apps, from MVP to App Store launch.",
    tags: ["iOS", "Android", "MVP"],
    href: "/services#mobile-app-development",
  },
];

const ServicePillars = () => (
  <section id="services" className="py-20 md:py-28">
    <Container>
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-16 items-end mb-12 md:mb-16">
        <Reveal>
          <Eyebrow>What we do</Eyebrow>
          <Heading className="mt-6" lead="Everything your brand needs online," strong="from one team." />
        </Reveal>
        <Reveal delay={0.1} className="lg:pb-2">
          <p className="max-w-[46ch] text-[15px] md:text-base leading-relaxed text-foreground/60">
            Websites, search, ads and automation run by one team, so nothing gets lost between agencies and every
            piece pushes the same goal.
          </p>
          <Link to="/services" className={`${btnPrimary} mt-6`}>
            Explore all services
            <ArrowRight size={15} className={arrowNudge} />
          </Link>
        </Reveal>
      </div>

      <Reveal>
        <ul className="r-20 overflow-hidden bg-white border border-black/[0.06]">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className={i > 0 ? "border-t border-black/[0.06]" : ""}>
                <Link
                  to={s.href}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 md:gap-6 px-4 py-4 sm:px-6 md:px-8 md:py-6 transition-colors duration-300 hover:bg-[#f5f5f5]"
                >
                  <span className="r-14 flex h-12 w-12 md:h-14 md:w-14 items-center justify-center bg-[#efefef] text-foreground transition-colors duration-300 group-hover:bg-foreground group-hover:text-white">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>

                  <span className="min-w-0 md:grid md:grid-cols-[1.1fr_1fr] md:items-center md:gap-8">
                    <span className="block min-w-0">
                      <span className="flex items-baseline gap-3">
                        <span className="hidden sm:inline font-mono text-[11px] text-foreground/35">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="block font-display text-[17px] sm:text-xl md:text-[26px] font-semibold leading-tight tracking-[-0.025em] transition-transform duration-300 md:group-hover:translate-x-1">
                          {s.title}
                        </span>
                      </span>
                      <span className="mt-1 block text-[13px] md:text-sm leading-snug text-foreground/55 md:hidden">
                        {s.desc}
                      </span>
                    </span>
                    <span className="hidden md:block">
                      <span className="block text-sm leading-snug text-foreground/55">{s.desc}</span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <span key={t} className="r-20 border border-black/[0.08] px-2.5 py-1 text-[11.5px] text-foreground/65">
                            {t}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>

                  <ArrowDot>
                    <ArrowUpRight size={17} />
                  </ArrowDot>
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </Container>
  </section>
);

export default ServicePillars;
