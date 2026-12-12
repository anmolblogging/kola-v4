import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Arrow, Body, H2, Reveal, Section, btn } from "./ui";

type Service = {
  title: string;
  tagline: string;
  desc: string;
  tags: string[];
  href: string;
  visual?: ReactNode;
};

/* ─── Clean vector/UI artworks in #0A0A0A, #3A3ABE, and #FFFFFF ─── */

const WebsiteArtwork = () => (
  <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F4F5FA] p-4">
    <div className="relative w-full max-w-[310px] overflow-hidden rounded-xl border border-black/[0.09] bg-white shadow-[0_16px_34px_-14px_rgba(10,10,10,0.2)] transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#FAFAFC] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-black/20" />
          <span className="h-2 w-2 rounded-full bg-black/20" />
          <span className="h-2 w-2 rounded-full bg-kola" />
        </div>
        <span className="rounded bg-black/[0.04] px-2 py-0.5 font-display text-[9.5px] font-medium text-black/50">
          kola.studio
        </span>
        <span className="font-display text-[10px] font-bold tabular-nums text-kola">99</span>
      </div>

      <div className="grid grid-cols-[1.15fr_0.85fr] gap-2.5 p-3">
        <div className="flex flex-col justify-between rounded-lg bg-[#121629] p-3 text-white">
          <span className="inline-flex w-fit rounded bg-kola px-1.5 py-0.5 font-display text-[8.5px] font-semibold uppercase tracking-wider">
            Live
          </span>
          <div className="mt-3">
            <p className="font-display text-[12px] font-semibold leading-tight">
              Built to convert &amp; scale.
            </p>
            <div className="mt-2 flex gap-1.5">
              <span className="h-1.5 w-10 rounded-full bg-white/80" />
              <span className="h-1.5 w-5 rounded-full bg-kola-dark" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="rounded-lg border border-black/[0.07] bg-[#F7F8FC] p-2.5">
            <span className="block font-display text-[8.5px] font-semibold uppercase tracking-wider text-black/45">
              Speed
            </span>
            <span className="mt-0.5 block font-display text-[15px] font-bold leading-none text-kola">
              0.4s
            </span>
          </div>
          <div className="rounded-lg border border-black/[0.07] bg-[#F7F8FC] p-2.5">
            <span className="block font-display text-[8.5px] font-semibold uppercase tracking-wider text-black/45">
              Stack
            </span>
            <span className="mt-0.5 block font-display text-[11px] font-semibold leading-tight text-black">
              WP · Shopify · Next
            </span>
          </div>
        </div>
      </div>
    </div>

    <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-lg border border-black/[0.08] bg-white px-2.5 py-1 shadow-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-kola" />
      <span className="font-display text-[9.5px] font-semibold uppercase tracking-wider text-black">
        SEO Ready
      </span>
    </div>
  </div>
);

const SeoArtwork = () => (
  <div className="relative flex h-full w-full items-end justify-center overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F5FA] p-3 pt-5">
    <svg viewBox="0 0 140 80" className="absolute inset-x-2 top-2 h-16 w-[calc(100%-16px)]" fill="none" aria-hidden="true">
      <path d="M8 66 C 40 60, 74 44, 126 12" stroke="#3A3ABE" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M118 11 L128 11 L126 21" stroke="#3A3ABE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div className="relative z-10 flex w-full items-end gap-1.5 px-1">
      {[28, 42, 56, 74, 92].map((h, i) => (
        <div
          key={i}
          className={`flex-1 rounded-t-md transition-transform duration-300 group-hover:scale-y-105 ${
            i >= 3 ? "bg-kola" : i === 2 ? "bg-[#121629]" : "bg-black/15"
          }`}
          style={{ height: `${Math.round(h * 0.72)}px`, transformOrigin: "bottom" }}
        />
      ))}
    </div>
  </div>
);

const PerformanceArtwork = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F5FA] p-3">
    <div className="flex items-center justify-between">
      <span className="rounded bg-white px-1.5 py-0.5 font-display text-[9px] font-semibold text-black shadow-sm">
        ROAS
      </span>
      <span className="font-display text-[13px] font-bold text-kola">4.8×</span>
    </div>
    <svg viewBox="0 0 140 54" className="my-1 h-12 w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="perfFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A3ABE" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#3A3ABE" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M4 44 L28 34 L54 38 L82 20 L108 24 L136 8 L136 52 L4 52 Z" fill="url(#perfFill)" />
      <path d="M4 44 L28 34 L54 38 L82 20 L108 24 L136 8" stroke="#3A3ABE" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="136" cy="8" r="3" fill="#121629" />
    </svg>
    <div className="flex items-center gap-1.5">
      <span className="rounded bg-white px-2 py-0.5 font-display text-[9px] font-medium text-black/75 shadow-sm">
        Google
      </span>
      <span className="rounded bg-white px-2 py-0.5 font-display text-[9px] font-medium text-black/75 shadow-sm">
        Meta
      </span>
    </div>
  </div>
);

const CroArtwork = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F5FA] p-3">
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 shadow-sm">
        <span className="text-[9.5px] font-medium text-black/70">Traffic</span>
        <span className="h-1.5 w-10 rounded-full bg-black/15" />
      </div>
      <div className="mx-2 flex items-center justify-between rounded-lg bg-[#121629] px-2.5 py-1.5 text-white shadow-sm">
        <span className="text-[9.5px] font-medium">Funnel</span>
        <span className="h-1.5 w-8 rounded-full bg-kola-dark" />
      </div>
      <div className="mx-4 flex items-center justify-between rounded-lg bg-kola px-2.5 py-1.5 text-white shadow-sm">
        <span className="text-[9.5px] font-semibold">Leads</span>
        <span className="font-display text-[9.5px] font-bold">↑</span>
      </div>
    </div>
  </div>
);

const AutomationArtwork = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F5FA] p-3">
    <div className="relative flex h-16 w-20 items-center justify-center rounded-2xl bg-kola text-white shadow-[0_12px_24px_-8px_rgba(58,58,190,0.45)] transition-transform duration-300 group-hover:scale-105">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white" />
        <span className="h-2 w-2 rounded-full bg-white/80" />
        <span className="h-2 w-2 rounded-full bg-white/60" />
      </div>
      <span className="absolute -bottom-1.5 left-4 h-3 w-3 rotate-45 bg-kola" />
    </div>
  </div>
);

const SERVICES: Service[] = [
  {
    title: "Website Development",
    tagline: "Fast, conversion-focused WordPress, Shopify & custom sites.",
    desc: "Fast, modern, SEO-ready websites built on WordPress, Shopify, or custom code to make a lasting impression.",
    tags: ["Custom Design", "SEO Ready", "High Performance"],
    href: "/services/website-development",
    visual: <WebsiteArtwork />,
  },
  {
    title: "SEO, AEO & GEO",
    tagline: "Rank higher on Google & get cited by AI tools like ChatGPT.",
    desc: "Rank higher, get more traffic, and grow consistently.",
    tags: ["Technical SEO", "AI Search", "Content"],
    href: "/services/seo-aeo-geo",
    visual: <SeoArtwork />,
  },
  {
    title: "Performance Marketing",
    tagline: "ROI-driven Google, Meta & LinkedIn campaigns built to scale.",
    desc: "Data-backed paid campaigns built for measurable ROI.",
    tags: ["Google Ads", "Meta Ads", "Tracking"],
    href: "/services/performance-marketing",
    visual: <PerformanceArtwork />,
  },
  {
    title: "Lead Generation & CRO",
    tagline: "Landing pages & conversion funnels that turn visits into leads.",
    desc: "High-converting landing pages, forms, and funnels.",
    tags: ["Landing Pages", "Funnels", "CRO"],
    href: "/services/lead-generation",
    visual: <CroArtwork />,
  },
  {
    title: "AI Automation",
    tagline: "AI agents, WhatsApp bots & automated CRM workflows.",
    desc: "Automated workflows connecting CRM, email, and chat.",
    tags: ["AI Agents", "WhatsApp", "CRM"],
    href: "/services/ai-automation",
    visual: <AutomationArtwork />,
  },
];

const MORE_SERVICES = [
  { title: "Social Media Marketing", href: "/services/social-media-marketing" },
  { title: "Content & Strategy", href: "/services/content-strategy" },
  { title: "Brand Identity & Design", href: "/services/brand-identity" },
  { title: "Mobile App Development", href: "/services/mobile-app-development" },
];

const flagship = SERVICES[0];
const coreServices = SERVICES.slice(1, 5);

const cardShell =
  "rounded-[22px] border border-black/[0.07] bg-white shadow-[0_4px_24px_-12px_rgba(0,0,0,0.08)] transition-all duration-300 hover:border-black/20 hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.14)]";

const pillTag =
  "whitespace-nowrap rounded-full border border-black/[0.1] bg-white px-3 py-1 text-[11.5px] font-medium text-foreground/75";

const ServicePillars = () => (
  <Section id="services" tone="grey" bleed className="!bg-[#F8F8FA]">
    <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
      <Reveal className="mb-10 md:mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div>
          <H2 className="max-w-[16ch]">Everything your brand needs online, from one team.</H2>
        </div>
        <div className="flex flex-col items-start gap-5 lg:max-w-[42ch] lg:items-end lg:pb-1 lg:text-right">
          <Body>
            Websites, search, ads and automation under one roof, so nothing gets lost between agencies.
          </Body>
          <Link to="/services" className={btn.outline}>
            Explore all services
            <Arrow />
          </Link>
        </div>
      </Reveal>

      {/* 5-card Asymmetric Bento: 4-col flagship + 8-col 2×2 grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* 01 Flagship Website Development */}
        <Reveal className="lg:col-span-4">
          <article className={`${cardShell} group flex h-full flex-col justify-between p-7 md:p-8`}>
            <div>
              <p className="inline-flex items-center gap-2 whitespace-nowrap font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] tabular-nums text-foreground/50">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-kola" aria-hidden="true" />
                Service / 01
              </p>

              <h3 className="mt-4 font-display text-[28px] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground md:text-[32px]">
                {flagship.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[24px] text-foreground/65">
                {flagship.desc}
              </p>

              <div className="mt-6">
                <Link
                  to={flagship.href}
                  className="group/btn inline-flex items-center gap-2.5 rounded-full bg-kola px-6 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#121629]"
                >
                  Build Your Website
                  <ArrowRight size={15} className="transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </div>

            <div className="mt-7">
              <Link to={flagship.href} aria-label={flagship.title} className="block">
                {flagship.visual}
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {flagship.tags.map((t) => (
                <span key={t} className={pillTag}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        </Reveal>

        {/* 02–05 Core 2×2 Grid */}
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {coreServices.map((s, idx) => {
            const num = String(idx + 2).padStart(2, "0");
            return (
              <li key={s.title}>
                <Reveal delay={(idx + 1) * 0.05} className="h-full">
                  <Link
                    to={s.href}
                    className={`${cardShell} group flex h-full flex-col justify-between p-6 md:p-7`}
                  >
                    <div className="grid grid-cols-[1fr_132px] items-center gap-5 sm:grid-cols-[1fr_152px]">
                      <div className="min-w-0">
                        <p className="inline-flex items-center gap-2 whitespace-nowrap font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] tabular-nums text-foreground/50">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-kola" aria-hidden="true" />
                          Service / {num}
                        </p>
                        <h3 className="mt-3 font-display text-[20px] font-semibold leading-[1.15] tracking-[-0.03em] text-foreground transition-colors group-hover:text-kola md:text-[22px]">
                          {s.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] leading-[21px] text-foreground/65">
                          {s.tagline}
                        </p>
                      </div>

                      <div className="relative h-[132px] w-full">
                        {s.visual}
                        <span className="keep-round absolute -bottom-2.5 -right-2.5 z-20 flex h-9 w-9 items-center justify-center border border-black/[0.08] bg-white text-foreground shadow-[0_4px_12px_rgba(0,0,0,0.10)] transition-colors duration-200 group-hover:border-kola group-hover:bg-kola group-hover:text-white">
                          <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {s.tags.map((t) => (
                        <span key={t} className={pillTag}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Quiet link bar for the remaining 4 disciplines */}
      <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08] pt-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]">
          <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-foreground/45">
            Also offering
          </span>
          {MORE_SERVICES.map((m) => (
            <Link
              key={m.title}
              to={m.href}
              className="font-medium text-foreground/75 transition-colors hover:text-kola"
            >
              {m.title}
            </Link>
          ))}
        </div>
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-kola hover:underline"
        >
          View all 9 services
          <ArrowRight size={14} />
        </Link>
      </Reveal>
    </div>
  </Section>
);

export default ServicePillars;
