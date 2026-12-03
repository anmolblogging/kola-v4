import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import {
  Check,
  Plus,
  Quote,
  Code2,
  Search,
  Target,
  Palette,
  BarChart3,
  Share2,
  FileText,
  Cpu,
  Smartphone,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { lenisInstance } from "@/App";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ContactForm from "@/components/ContactForm";
import {
  Arrow,
  Body,
  Card,
  Chip,
  CtaPanel,
  H2,
  Hi,
  PageHero,
  Reveal,
  Section,
  SectionHeader,
  Tray,
  btn,
} from "@/components/home/ui";

import {
  SiWordpress,
  SiShopify,
  SiReact,
  SiTailwindcss,
  SiGithub,
  SiGoogleanalytics,
  SiMeta,
  SiOpenai,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiSupabase,
  SiFirebase,
  SiVercel,
  SiNetlify,
  SiFigma,
  SiCanva,
  SiWebflow,
  SiFramer,
  SiWoocommerce,
  SiCloudflare,
  SiGoogleads,
  SiGoogletagmanager,
  SiGooglesearchconsole,
  SiSemrush,
  SiHubspot,
  SiZapier,
} from "react-icons/si";

/* ══════════════════════════════════════════
   DETAILED SERVICES DATA
   ══════════════════════════════════════════ */

/* Same order and names as the homepage services section. Each id is the
   anchor the homepage and footer link to (e.g. /services#web-dev). */
const detailedServices = [
  {
    id: "web-dev",
    icon: Code2,
    num: "01",
    title: "Website Development",
    tagline: "High-speed, SEO-engineered digital platforms.",
    desc: "We engineer lightning-fast, conversion-focused websites that position your brand as a market leader. Whether you require a custom WordPress theme, an optimized Shopify store, or a bespoke React / Next.js web application, our builds prioritize performance, clean code, and zero technical debt.",
    deliverables: [
      "Custom WordPress & WooCommerce Development",
      "Shopify & Shopify Plus Store Architecture",
      "Headless CMS & Full-Stack React / Next.js",
      "Mobile-First & 90+ Core Web Vitals Optimization",
      "Seamless API, CRM & Payment Gateway Integrations",
    ],
    tech: ["WordPress", "Shopify", "React", "Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "seo-aeo",
    icon: Search,
    num: "02",
    title: "SEO, AEO & GEO",
    tagline: "Own search rankings across Google and AI search engines.",
    desc: "Search is evolving rapidly. We optimize your digital presence not only for traditional search engines like Google and Bing, but also for generative AI answer engines (ChatGPT, Perplexity, Google Gemini). We build enduring organic authority that turns searchers into qualified buyers.",
    deliverables: [
      "Technical SEO Audits & Core Web Vitals Remediation",
      "Answer & Generative Engine Optimization (AEO & GEO) for LLMs & AI Search",
      "High-Intent Keyword Strategy & Content Topic Clusters",
      "Structured Schema Markup & Rich Snippet Engineering",
      "High-Quality White-Hat Editorial Link Acquisition",
    ],
    tech: ["Google Search Console", "Ahrefs", "Semrush", "Schema.org", "Analytics"],
  },
  {
    id: "ai-automation",
    icon: Cpu,
    num: "03",
    title: "AI Automation",
    tagline: "Put repetitive work on autopilot with AI agents and workflows.",
    desc: "We design and build AI automation that saves your team hours every week. From AI chatbots that answer customers and qualify leads around the clock to back-office workflows that connect your CRM, email, WhatsApp and spreadsheets, every automation is secure, measurable and built around how your business actually runs.",
    deliverables: [
      "AI Chatbots & WhatsApp Assistants for Sales and Support",
      "AI Agents for Lead Qualification, Follow-Ups & Routing",
      "Workflow Automation across CRM, Email, Sheets & WhatsApp",
      "Custom GPT & LLM Integrations with Your Business Data",
      "Document Processing, Reporting & Data Entry Automation",
    ],
    tech: ["OpenAI", "Python", "Node.js", "Zapier", "Supabase"],
  },
  {
    id: "mobile-app-development",
    icon: Smartphone,
    num: "04",
    title: "Mobile App Development",
    tagline: "iOS and Android apps built to launch fast and scale.",
    desc: "We design and develop mobile apps that people keep coming back to. From MVP to full launch, we build iOS and Android apps with fast performance, intuitive UX and a secure backend, then handle App Store and Google Play submission, analytics and ongoing updates so your app keeps improving after go-live.",
    deliverables: [
      "Cross-Platform iOS & Android App Development",
      "MVP Scoping, UX Wireframes & Clickable Prototypes",
      "Secure Backend, APIs, Login & Push Notifications",
      "App Store & Google Play Submission and Optimisation",
      "Analytics, Crash Monitoring & Ongoing Maintenance",
    ],
    tech: ["React Native", "Expo", "Firebase", "Supabase", "Node.js"],
  },
  {
    id: "performance-marketing",
    icon: BarChart3,
    num: "05",
    title: "Performance Marketing",
    tagline: "ROI-driven acquisition campaigns tuned for maximum ROAS.",
    desc: "Stop burning ad budget on vanity impressions. We structure, manage, and scale data-backed paid advertising campaigns across Meta Ads, Google Ads, and LinkedIn with relentless focus on customer acquisition cost (CAC) and verified ROAS.",
    deliverables: [
      "Full-Funnel Meta Ads (Facebook & Instagram) Management",
      "Google Search, Performance Max & Shopping Campaigns",
      "Retargeting & Dynamic Audience Segmentation",
      "Creative Ad Copywriting & High-Converting Ad Formats",
      "Transparent Real-Time ROAS & CPA Dashboard Reporting",
    ],
    tech: ["Meta Ads Manager", "Google Ads", "GA4", "Looker Studio"],
  },
  {
    id: "lead-gen",
    icon: Target,
    num: "06",
    title: "Lead Generation & Conversion",
    tagline: "Systematized pipelines that turn traffic into revenue.",
    desc: "Traffic is meaningless without conversion. We construct multi-step lead generation funnels, high-converting landing pages, and automated nurture sequences that capture high-intent prospects and deliver sales-ready leads straight into your CRM.",
    deliverables: [
      "High-Converting Landing Page Design & Copywriting",
      "Multi-Step Lead Qualification Funnels",
      "Conversion Rate Optimization (CRO) & A/B Split Testing",
      "Automated Email Nurture & Lead Scoring Workflows",
      "Real-Time CRM & Webhook Integrations (HubSpot, Zapier)",
    ],
    tech: ["Figma", "Next.js", "HubSpot", "Zapier", "Analytics"],
  },
  {
    id: "social-media",
    icon: Share2,
    num: "07",
    title: "Social Media Marketing",
    tagline: "Build a loyal, engaged community around your brand.",
    desc: "We turn social channels into brand growth engines. Our content strategy, video reel concepts, and community engagement tactics ensure your brand stays top-of-mind and builds compounding social proof.",
    deliverables: [
      "Cross-Platform Social Media Strategy & Positioning",
      "Monthly Content Calendars (Reels, Carousels, Stories)",
      "Creative Copywriting & Graphic Design Production",
      "Community Engagement & Direct Message Lead Capture",
      "Monthly Performance Analytics & Trend Adaptation",
    ],
    tech: ["Instagram", "LinkedIn", "Meta Suite", "Canva", "Figma"],
  },
  {
    id: "content-strategy",
    icon: FileText,
    num: "08",
    title: "Content Creation & Strategy",
    tagline: "Authority-building editorial that ranks and converts.",
    desc: "Content is the bedrock of modern digital authority. We write compelling, deeply researched editorial pieces, case studies, and website copy that educates your prospective buyers and solidifies your market dominance.",
    deliverables: [
      "SEO-Optimized Pillar Articles & Thought Leadership",
      "Website Copywriting & Conversion Sales Pages",
      "Case Studies & Customer Success Story Production",
      "Email Marketing Newsletters & Campaign Sequences",
      "Content Distribution & Multi-Channel Repurposing",
    ],
    tech: ["SEO Copy", "Markdown", "WordPress CMS", "Grammarly"],
  },
  {
    id: "brand-identity",
    icon: Palette,
    num: "09",
    title: "Brand Identity & Design",
    tagline: "Memorable design systems that command authority and trust.",
    desc: "We define brand aesthetics that captivate modern audiences. From cohesive design systems and visual identity to comprehensive UI/UX guidelines and marketing collateral, we ensure every touchpoint conveys premium quality and credibility.",
    deliverables: [
      "Complete Visual Brand Identity & Logo Systems",
      "Design Systems & Component Libraries in Figma",
      "UI/UX Architecture for Web and Mobile Interfaces",
      "Brand Guidelines (Typography, Color Palettes, Imagery)",
      "Digital Marketing Assets & Pitch Deck Presentations",
    ],
    tech: ["Figma", "Canva", "Adobe Suite", "Design Tokens"],
  },
];

const techStack = [
  { icon: SiWordpress, name: "WordPress" },
  { icon: SiShopify, name: "Shopify" },
  { icon: SiWebflow, name: "Webflow" },
  { icon: SiFramer, name: "Framer" },
  { icon: SiWoocommerce, name: "WooCommerce" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiJavascript, name: "JavaScript" },
  { icon: SiTailwindcss, name: "Tailwind" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiExpress, name: "Express" },
  { icon: SiMongodb, name: "MongoDB" },
  { icon: SiPostgresql, name: "PostgreSQL" },
  { icon: SiSupabase, name: "Supabase" },
  { icon: SiFirebase, name: "Firebase" },
  { icon: SiVercel, name: "Vercel" },
  { icon: SiNetlify, name: "Netlify" },
  { icon: SiGithub, name: "GitHub" },
  { icon: SiCloudflare, name: "Cloudflare" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiCanva, name: "Canva" },
  { icon: SiGoogleanalytics, name: "Analytics" },
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiGoogletagmanager, name: "Tag Manager" },
  { icon: SiGooglesearchconsole, name: "Search Console" },
  { icon: SiSemrush, name: "Semrush" },
  { icon: SiHubspot, name: "HubSpot" },
  { icon: SiMeta, name: "Meta Ads" },
  { icon: SiZapier, name: "Zapier" },
  { icon: SiOpenai, name: "ChatGPT / AI" },
  { icon: SiPython, name: "Python" },
];


const serviceFaqs = [
  {
    q: "How do we choose between a monthly retainer and a one-time project?",
    a: "If you have a defined deliverable with fixed scope (such as a new website build or a brand identity redesign), a One-Time Project is ideal. For ongoing growth, SEO, paid ads, continuous CRO, and dedicated support, our Monthly Retainer gives you a fully managed team at predictable rates.",
  },
  {
    q: "How long does a typical website development project take?",
    a: "Standard WordPress or Shopify builds take between 3 to 5 weeks from discovery to deployment. Custom React / Next.js applications and large eCommerce platforms typically take 6 to 8 weeks depending on complexity.",
  },
  {
    q: "Will we own all the code and digital assets after completion?",
    a: "Yes, 100%. Upon completion and final handover, you receive full administrative ownership of your repository, website hosting, CMS credentials, and design files with zero lock-in.",
  },
  {
    q: "Do you sign Non-Disclosure Agreements (NDAs)?",
    a: "Yes. We respect client confidentiality and regularly sign mutual NDAs before reviewing sensitive business data or project requirements.",
  },
];

const testimonials = [
  {
    quote:
      "Working with Kola Communications has been a game-changer for our business. Their innovative approach to content and design helped us connect more deeply with our audience.",
    name: "Dhairya Shah",
    role: "Content & Design",
  },
  {
    quote:
      "From initial brand strategy to digital execution, Kola delivered beyond expectations. Our organic visibility and qualified leads skyrocketed within months.",
    name: "Aakash Mehta",
    role: "Head of Growth, Zenith Labs",
  },
  {
    quote:
      "The strategic clarity and design finesse Kola brings to the table are unmatched. They transformed our digital presence into our most powerful sales asset.",
    name: "Priya Nair",
    role: "Marketing Director, Horizon Media",
  },
];

const engagementModels = [
  {
    kicker: "Continuous Scaling",
    badge: "Most Popular",
    title: "Monthly Growth Retainer",
    desc: "A fully managed monthly engagement covering strategy, execution and reporting, so you can focus on running your business.",
    features: [
      "Dedicated account manager & weekly sprints",
      "Full-stack web maintenance & CRO tuning",
      "SEO, AEO & GEO for Google and AI search engines",
      "Paid ads structuring & ROAS scaling",
      "Monthly executive analytics reports",
    ],
    cta: "Inquire for Retainer",
    dark: true,
  },
  {
    kicker: "Fixed Scope",
    badge: "Milestone Based",
    title: "One-Time Project",
    desc: "End-to-end execution for a specific website redesign, eCommerce migration, brand launch, or AI workflow. Ideal for businesses with a defined timeline and scope.",
    features: [
      "Clearly defined scope & fixed timeline",
      "Dedicated project manager & milestone reviews",
      "Complete code ownership, zero lock-in",
      "Post-launch 30-day warranty & training",
      "Strict adherence to budgets & deliverables",
    ],
    cta: "Request Project Proposal",
    dark: false,
  },
];

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenisInstance) lenisInstance.scrollTo(el, { offset: -100 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
};

/* ══════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════ */

const ServicesPage = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { hash } = useLocation();

  // Jump to a service when arriving from a link like /services#web-dev
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => {
      scrollToId(decodeURIComponent(hash.slice(1)));
    }, 350);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Services | Kola Communications — Website & Digital Marketing Agency</title>
        <meta
          name="description"
          content="Website development, SEO, AEO & GEO, AI automation, mobile app development, performance marketing, lead generation, social media, content and branding. Kola Communications, Mumbai."
        />
        <link rel="canonical" href="https://kolacommunications.com/services" />
        <meta property="og:title" content="Services | Kola Communications" />
        <meta property="og:url" content="https://kolacommunications.com/services" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Kola Communications Services",
            itemListElement: detailedServices.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.desc,
                url: `https://kolacommunications.com/services#${s.id}`,
                provider: { "@type": "ProfessionalService", name: "Kola Communications", url: "https://kolacommunications.com" },
                areaServed: ["IN", "AU", "GB", "AE", "US"],
              },
            })),
          })}
        </script>
      </Helmet>

      <CustomCursor />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      <main className="overflow-x-clip">
        {/* Hero */}
        <PageHero
          chip="Services"
          title={
            <>
              Services that supercharge <Hi>your business growth.</Hi>
            </>
          }
          intro="From high-performance websites and mobile apps to SEO, AEO and GEO, AI automation and performance marketing, everything we build is designed to deliver measurable business growth."
        >
          <button type="button" onClick={() => setContactOpen(true)} className={btn.primary}>
            Book a Free Strategy Call
            <Arrow />
          </button>
          <Link to="/projects" className={btn.outline}>
            Explore Our Work
            <Arrow />
          </Link>
        </PageHero>

        {/* Quick jump */}
        <Section label="Jump to a service" className="!pt-0">
          <Reveal>
            <nav aria-label="Services on this page">
              <ul className="mx-auto flex max-w-[980px] flex-wrap justify-center gap-2">
                {detailedServices.map((s) => {
                  const Icon = s.icon;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          window.history.replaceState(null, "", `#${s.id}`);
                          scrollToId(s.id);
                        }}
                        className="r-20 inline-flex items-center gap-2 bg-white px-3.5 py-2 text-[13.5px] font-medium text-foreground/75 card-shadow transition-colors duration-200 hover:text-kola"
                      >
                        <Icon size={15} strokeWidth={1.8} className="text-kola" aria-hidden="true" />
                        {s.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </Reveal>
        </Section>

        {/* Services */}
        <Section id="all-services">
          <SectionHeader
            chip="What we do"
            title={
              <>
                Engineered for <Hi>end-to-end execution.</Hi>
              </>
            }
          />

          <Tray>
            <div className="flex flex-col gap-2 md:gap-3">
              {detailedServices.map((service, i) => {
                const Icon = service.icon;
                const flip = i % 2 === 1;
                return (
                  <Reveal key={service.id}>
                    <article
                      id={service.id}
                      aria-labelledby={`${service.id}-title`}
                      className="r-20 scroll-mt-28 grid grid-cols-1 gap-6 bg-white p-5 card-shadow sm:p-7 lg:grid-cols-2 lg:gap-10 lg:p-10"
                    >
                      <div className={`flex min-w-0 flex-col ${flip ? "lg:order-2" : ""}`}>
                        <div className="flex items-center justify-between">
                          <span className="r-14 flex h-12 w-12 items-center justify-center bg-kola-soft text-kola">
                            <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <span className="font-display text-[15px] font-medium tabular-nums text-foreground/40">
                            {service.num} / {String(detailedServices.length).padStart(2, "0")}
                          </span>
                        </div>
                        <h3
                          id={`${service.id}-title`}
                          className="mt-6 font-display text-[26px] font-medium leading-[1.1] tracking-[-0.035em] md:text-[32px]"
                        >
                          {service.title}
                        </h3>
                        <p className="mt-2 text-[15px] font-medium leading-[23px] text-kola">{service.tagline}</p>
                        <p className="mt-4 text-[15px] leading-[24px] text-foreground/65 md:text-[16px] md:leading-[26px]">
                          {service.desc}
                        </p>
                        <ul className="mt-6 flex flex-wrap gap-1.5 lg:mt-auto lg:pt-6" aria-label="Tools and platforms">
                          {service.tech.map((t) => (
                            <li key={t} className="r-20 bg-[#f3f3f5] px-3 py-1 text-[12.5px] font-medium text-foreground/70">
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={`r-14 min-w-0 bg-[#f6f6f8] p-5 sm:p-6 lg:p-7 ${flip ? "lg:order-1" : ""}`}>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-foreground/55">
                          Key Deliverables
                        </p>
                        <ul className="mt-4 flex flex-col">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-3 border-t border-black/[0.06] py-3 text-[15px] leading-[22px] text-foreground/80 first:border-t-0 first:pt-0 last:pb-0"
                            >
                              <span className="keep-round mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-kola text-white">
                                <Check size={12} strokeWidth={3} aria-hidden="true" />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </Tray>
        </Section>

        {/* Tech stack */}
        <Section id="technologies">
          <SectionHeader
            chip="Tech stack"
            title={
              <>
                Technologies we build <Hi>and scale with.</Hi>
              </>
            }
          />
          <Reveal>
            <ul className="mx-auto flex max-w-[980px] flex-wrap justify-center gap-2 md:gap-2.5">
              {techStack.map(({ icon: Icon, name }) => (
                <li
                  key={name}
                  className="r-14 flex items-center gap-2.5 bg-white px-3.5 py-2.5 text-[13.5px] font-medium card-shadow"
                >
                  <Icon size={16} className="text-foreground/80" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* Engagement models */}
        <Section id="engagement">
          <SectionHeader
            chip="How we work together"
            title={
              <>
                Transparent ways <Hi>to collaborate.</Hi>
              </>
            }
          />
          <Reveal>
            <Tray>
              <div className="grid grid-cols-1 gap-2 md:gap-3 lg:grid-cols-2">
                {engagementModels.map((m) => (
                  <div
                    key={m.title}
                    className={`r-20 flex flex-col p-6 sm:p-8 lg:p-10 ${m.dark ? "kola-panel text-white" : "bg-white card-shadow"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold uppercase tracking-[0.1em] ${m.dark ? "text-white/60" : "text-foreground/55"}`}
                      >
                        {m.kicker}
                      </span>
                      <span
                        className={`r-20 px-3 py-1 text-[12.5px] font-medium ${
                          m.dark ? "bg-white/10 text-white/85" : "bg-[#f3f3f5] text-foreground/70"
                        }`}
                      >
                        {m.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-[26px] font-medium leading-[1.1] tracking-[-0.035em] md:text-[32px]">
                      {m.title}
                    </h3>
                    <p className={`mt-3 text-[15px] leading-[24px] ${m.dark ? "text-white/70" : "text-foreground/65"}`}>
                      {m.desc}
                    </p>
                    <ul className="mb-8 mt-6 flex flex-col gap-3">
                      {m.features.map((f) => (
                        <li
                          key={f}
                          className={`flex items-start gap-3 text-[15px] leading-[22px] ${m.dark ? "text-white/90" : "text-foreground/80"}`}
                        >
                          <span
                            className={`keep-round mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center ${
                              m.dark ? "bg-white text-foreground" : "bg-kola text-white"
                            }`}
                          >
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => setContactOpen(true)}
                      className={`${m.dark ? btn.light : btn.dark} mt-auto w-full sm:w-auto sm:self-start`}
                    >
                      {m.cta}
                      <Arrow />
                    </button>
                  </div>
                ))}
              </div>
            </Tray>
          </Reveal>
        </Section>

        {/* Testimonials */}
        <Section id="testimonials">
          <SectionHeader
            chip="Client voices"
            title={
              <>
                What clients say <Hi>about working with us.</Hi>
              </>
            }
          />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08} className="h-full">
                <Card className="flex h-full flex-col p-6 md:p-7">
                  <span className="r-12 flex h-10 w-10 items-center justify-center bg-kola-soft text-kola">
                    <Quote size={18} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <blockquote className="mt-5 text-[16px] leading-[26px] text-foreground/80">"{t.quote}"</blockquote>
                  <p className="mt-auto pt-6 text-[15px] font-medium leading-snug">
                    {t.name}
                    <span className="mt-0.5 block text-[13.5px] font-normal text-foreground/55">{t.role}</span>
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <Chip>FAQ</Chip>
              <H2 className="mt-5">
                Frequently Asked <Hi>Questions.</Hi>
              </H2>
              <Body className="mt-4 max-w-[38ch]">Can't find yours? Ask us directly and we'll get back to you.</Body>
              <button type="button" onClick={() => setContactOpen(true)} className={`${btn.primary} mt-7`}>
                Ask a question
                <Arrow />
              </button>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="flex flex-col gap-2">
                {serviceFaqs.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <li key={faq.q} className="r-20 bg-white card-shadow">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`services-faq-${i}`}
                          onClick={() => setOpenFaq(isOpen ? null : i)}
                          className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left text-[16px] font-medium leading-snug tracking-[-0.01em] md:px-6"
                        >
                          {faq.q}
                          <span
                            className={`keep-round flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ${
                              isOpen ? "rotate-45 bg-kola text-white" : "bg-[#f3f3f5] text-foreground"
                            }`}
                          >
                            <Plus size={16} aria-hidden="true" />
                          </span>
                        </button>
                      </h3>
                      <div
                        id={`services-faq-${i}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-5 pr-14 text-[15px] leading-[24px] text-foreground/65 md:px-6 md:pr-16">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </Section>

        {/* Closing call to action */}
        <CtaPanel title="Ready to supercharge your digital growth?">
          <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
            Schedule a Discovery Call
            <Arrow />
          </button>
        </CtaPanel>
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ServicesPage;
