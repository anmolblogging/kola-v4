import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { lenisInstance } from "@/App";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ContactForm from "@/components/ContactForm";
import {
  Arrow,
  Body,
  Chip,
  CtaPanel,
  H2,
  Hi,
  PageHero,
  Reveal,
  Section,
  SectionHeader,
  TextLink,
  btn,
  line,
  lineDark,
} from "@/components/home/ui";
import { services, servicePath } from "@/data/services";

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

  // Jump to a service row when arriving from an old link like /services#web-dev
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
            itemListElement: services.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: s.title,
                description: s.description,
                url: `https://kolacommunications.com/services#${s.legacyId}`,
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

        {/* All nine services: one open list, each row opens its own page */}
        <Section id="all-services" tone="white" label="All services">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-10">
            <div>
              <Chip>What we do</Chip>
              <H2 className="mt-5">
                Nine services, <Hi>one team.</Hi>
              </H2>
            </div>
            <Body className="max-w-[40ch] lg:pb-2">Pick a service to see what is included and how we deliver it.</Body>
          </Reveal>

          <ul className={`border-b ${line}`}>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.slug} id={s.legacyId} className={`scroll-mt-28 border-t ${line} transition-colors duration-300 hover:border-foreground/40`}>
                  <Link
                    to={servicePath(s)}
                    aria-label={`${s.title}: ${s.tagline}`}
                    className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-5 md:grid-cols-[3rem_minmax(0,1fr)_auto] md:gap-x-6 md:py-6 lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.15fr)_auto] lg:items-center lg:gap-x-10"
                  >
                    <span className="pt-1.5 font-display text-[14px] font-medium tabular-nums text-foreground/40 lg:pt-0">
                      {s.num}
                    </span>

                    <div className="flex min-w-0 items-center gap-3.5 transition-transform duration-300 group-hover:translate-x-1">
                      <Icon size={22} strokeWidth={1.7} className="hidden shrink-0 text-kola sm:block" aria-hidden="true" />
                      <h3 className="font-display text-[22px] font-medium leading-[1.12] tracking-[-0.035em] md:text-[28px]">
                        {s.title}
                      </h3>
                    </div>

                    <span className="col-start-2 row-start-2 min-w-0 lg:col-start-3 lg:row-start-1">
                      <span className="block text-[15px] leading-[23px] text-foreground/65">{s.tagline}</span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.tools.slice(0, 3).map((t) => (
                          <span key={t} className="r-20 border border-foreground/15 px-2.5 py-1 text-[12.5px] text-foreground/70">
                            {t}
                          </span>
                        ))}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={22}
                      strokeWidth={1.6}
                      aria-hidden="true"
                      className="col-start-3 row-start-1 mt-1 text-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola lg:col-start-4 lg:mt-0"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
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
            <ul className={`grid grid-cols-2 gap-x-6 border-b ${line} sm:grid-cols-4 lg:grid-cols-8`}>
              {techStack.map(({ icon: Icon, name }) => (
                <li key={name} className={`flex items-center gap-2.5 border-t ${line} py-4 text-[14px] font-medium`}>
                  <Icon size={16} className="shrink-0 text-foreground/75" aria-hidden="true" />
                  <span className="min-w-0 truncate">{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* Engagement models */}
        <Section id="engagement" tone="dark">
          <SectionHeader
            dark
            chip="How we work together"
            title={
              <>
                Transparent ways <Hi dark>to collaborate.</Hi>
              </>
            }
          />
          <Reveal>
            <div className={`grid grid-cols-1 border-t ${lineDark} lg:grid-cols-2`}>
              {engagementModels.map((m, i) => (
                <div
                  key={m.title}
                  className={`flex flex-col py-10 lg:py-12 ${
                    i === 0 ? `border-b ${lineDark} lg:border-b-0 lg:border-r lg:pr-14` : "lg:pl-14"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/55">{m.kicker}</span>
                    <span className="r-20 border border-white/20 px-2.5 py-1 text-[12.5px] text-white/80">{m.badge}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[28px] font-medium leading-[1.1] tracking-[-0.035em] md:text-[36px]">
                    {m.title}
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-[15px] leading-[24px] text-white/65 md:text-[16px] md:leading-[26px]">
                    {m.desc}
                  </p>
                  <ul className="mb-9 mt-7 flex flex-col">
                    {m.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-3 border-t ${lineDark} py-3 text-[15px] leading-[22px] text-white/90`}
                      >
                        <Check size={16} strokeWidth={2.2} className="mt-[3px] shrink-0 text-kola-dark" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className={`${i === 0 ? btn.light : btn.ghostDark} mt-auto w-full sm:w-auto sm:self-start`}
                  >
                    {m.cta}
                    <Arrow />
                  </button>
                </div>
              ))}
            </div>
          </Reveal>
        </Section>

        {/* Testimonials */}
        <Section id="testimonials" tone="white">
          <SectionHeader
            chip="Client voices"
            title={
              <>
                What clients say <Hi>about working with us.</Hi>
              </>
            }
          />
          <div className={`grid grid-cols-1 border-t ${line} md:grid-cols-3`}>
            {testimonials.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 0.08}
                className={`h-full py-8 md:py-10 ${
                  i > 0 ? `border-t ${line} md:border-l md:border-t-0 md:pl-8 lg:pl-10` : ""
                } ${i < testimonials.length - 1 ? "md:pr-8 lg:pr-10" : ""}`}
              >
                <figure className="flex h-full flex-col">
                  <blockquote className="font-display text-[19px] font-medium leading-[1.4] tracking-[-0.015em] text-foreground/85 md:text-[20px]">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-auto pt-8 text-[15px] font-medium leading-snug">
                    {t.name}
                    <span className="mt-0.5 block text-[13.5px] font-normal text-foreground/55">{t.role}</span>
                  </figcaption>
                </figure>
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
              <button type="button" onClick={() => setContactOpen(true)} className="mt-7 text-left">
                <TextLink>Ask a question</TextLink>
              </button>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className={`border-b ${line}`}>
                {serviceFaqs.map((faq, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <li key={faq.q} className={`border-t ${line}`}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`services-faq-${i}`}
                          onClick={() => setOpenFaq(isOpen ? null : i)}
                          className="group flex w-full items-start justify-between gap-5 py-5 text-left font-display text-[18px] font-medium leading-snug tracking-[-0.02em] md:py-6 md:text-[21px]"
                        >
                          {faq.q}
                          <Plus
                            size={20}
                            aria-hidden="true"
                            className={`mt-0.5 shrink-0 transition-transform duration-300 ${
                              isOpen ? "rotate-45 text-kola" : "text-foreground/50 group-hover:text-foreground"
                            }`}
                          />
                        </button>
                      </h3>
                      <div
                        id={`services-faq-${i}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="max-w-[62ch] pb-6 pr-10 text-[15px] leading-[24px] text-foreground/65 md:text-[16px] md:leading-[26px]">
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
