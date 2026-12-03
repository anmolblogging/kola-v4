import { useState, useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useInView } from "framer-motion";
import { Award, HeartHandshake, Instagram, Lightbulb, Linkedin, TrendingUp } from "lucide-react";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ContactForm from "@/components/ContactForm";
import {
  Arrow,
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

/* ══════════════════════════════════════════
   ANIMATED COUNTER
   ══════════════════════════════════════════ */

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const AnimatedCounter = ({ value, prefix = "", suffix = "", decimals = 0 }: CounterProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const duration = 1600;
    const startTime = performance.now();
    let frame = 0;

    const update = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(ease * value);
      if (progress < 1) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {decimals > 0 ? displayValue.toFixed(decimals) : Math.round(displayValue)}
      {suffix}
    </span>
  );
};

/* ══════════════════════════════════════════
   DATA
   ══════════════════════════════════════════ */

const storyImage = "https://framerusercontent.com/images/mgRdbBZJGPn94ft58M4tL0u810.jpg?scale-down-to=1024";

const paragraphs = [
  {
    bold: "Kola Communications started with a small team and one simple observation:",
    text: "most digital marketing looked impressive in a pitch deck but rarely moved the needle where it actually mattered. We set out to build something different, an agency that treats every website, campaign and piece of content as a business investment, not a checkbox. Today we work with brands across India, Australia, the US, Europe and the Middle East.",
  },
  {
    bold: "Our work spans web development, social media marketing, SEO, AEO and GEO, paid media, content and AI-powered tools, but our focus never shifts.",
    text: "Every project starts with a clear goal and ends with a result we can point to. Design, data and strategy come together so nothing we build is just decoration, it is built to perform.",
  },
  {
    bold: "We care about the details most agencies skip:",
    text: "how a page loads on a slow connection, how a headline reads on a phone screen, how a campaign performs in week eight, not just week one. That care is what keeps our clients with us long after the first project ends.",
  },
];

const socials = [
  { icon: Instagram, label: "Kola Communications on Instagram", href: "https://www.instagram.com/p/DG5c5GTPtgh/" },
  { icon: Linkedin, label: "Kola Communications on LinkedIn", href: "https://in.linkedin.com/company/kolacommunications" },
];

const markets = ["India", "Australia", "the US", "Europe", "the Middle East"];

const values = [
  {
    icon: TrendingUp,
    title: "Results-Driven",
    desc: "We focus on delivering measurable outcomes that directly impact your business growth and success.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    desc: "We stay ahead of digital trends and leverage cutting-edge technologies to give you a competitive edge.",
  },
  {
    icon: HeartHandshake,
    title: "Client-Centric",
    desc: "Your success is our priority. We build lasting partnerships through transparent communication and dedicated support.",
  },
  {
    icon: Award,
    title: "Quality Excellence",
    desc: "We maintain the highest standards in every project, ensuring exceptional quality and attention to detail.",
  },
];

const stats = [
  { target: 218, prefix: "+", suffix: "%", decimals: 0, label: "Organic traffic", sub: "average client growth" },
  { target: 4.7, prefix: "", suffix: "x", decimals: 1, label: "Lead gen rate", sub: "vs industry standard" },
  { target: 8.9, prefix: "", suffix: "x", decimals: 1, label: "Paid ROAS", sub: "month-3 campaign returns" },
  { target: 150, prefix: "", suffix: "+", decimals: 0, label: "Websites delivered", sub: "across 6 markets" },
];

const capabilities = [
  {
    num: "01",
    title: "High-Performance Web",
    desc: "WordPress, Shopify, and custom React/Next.js builds tailored for rapid load times, conversion, and effortless scalability.",
  },
  {
    num: "02",
    title: "SEO, AEO & GEO",
    desc: "Dominate Google organic rankings and establish clear authority across AI search engines and generative platforms like ChatGPT, Google AI, Claude, Perplexity and more.",
  },
  {
    num: "03",
    title: "Lead Generation & Performance",
    desc: "Precision funnels, CRO, and targeted paid acquisition that systematically turns website traffic into qualified revenue.",
  },
  {
    num: "04",
    title: "Intelligent Workflows & AI",
    desc: "Modern AI integrations, custom automations, and intelligent tools designed to streamline business operations.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Consult & Align",
    desc: "We dive deep into your brand, audience, and business goals on a discovery call, and map out a clear growth blueprint.",
  },
  {
    step: "02",
    title: "Craft & Execute",
    desc: "From clean code to conversion copy and campaign setup, our team executes with attention to detail and milestone updates.",
  },
  {
    step: "03",
    title: "Scale & Measure",
    desc: "We track every key metric with transparent weekly and monthly reporting, iterating continuously to maximise return.",
  },
];

/* ══════════════════════════════════════════
   PAGE
   ══════════════════════════════════════════ */

const AboutPage = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>About Us | Kola Communications</title>
        <meta
          name="description"
          content="Kola Communications is a Mumbai-based website development and digital marketing agency empowering brands across India, Australia, the US, the UK, and UAE."
        />
        <link rel="canonical" href="https://kolacommunications.com/about" />
      </Helmet>

      <CustomCursor />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      <main className="overflow-x-clip">
        {/* HERO */}
        <PageHero
          chip="About us"
          title={
            <>
              Our story, our team, <Hi>our obsession with results.</Hi>
            </>
          }
          intro="Kola Communications is a Mumbai-based website development and digital marketing agency empowering brands across India, Australia, the US, the UK, and UAE."
        >
          <button type="button" onClick={openContact} className={btn.primary}>
            Schedule a Discovery Call <Arrow />
          </button>
          <a href="#story" className={btn.outline}>
            Read our story
          </a>
        </PageHero>

        {/* STORY */}
        <Section id="story" label="Our story" className="scroll-mt-24">
          <Tray>
            <div className="grid grid-cols-1 gap-2 md:gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <Reveal>
                <Card className="flex h-full flex-col p-2.5">
                  <div className="r-14 relative aspect-[4/5] w-full overflow-hidden bg-[#f3f3f5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[420px] lg:flex-1">
                    <img
                      src={storyImage}
                      alt="Kola Communications"
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="eager"
                      decoding="async"
                      width={420}
                      height={525}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-4 px-3.5 pb-3 pt-4 md:px-4">
                    <div className="min-w-0">
                      <p className="font-display text-[19px] font-medium leading-tight tracking-[-0.03em]">
                        Kola Communications
                      </p>
                      <p className="mt-1 text-[14px] text-foreground/60">Digital Marketing Agency</p>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      {socials.map(({ icon: Icon, href, label }) => (
                        <a
                          key={href}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="r-12 flex h-10 w-10 items-center justify-center bg-kola-soft text-kola transition-colors duration-300 hover:bg-kola hover:text-white"
                        >
                          <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                </Card>
              </Reveal>

              <Reveal delay={0.06}>
                <Card className="flex h-full flex-col p-6 md:p-10">
                  <div>
                    <Chip>Our story</Chip>
                  </div>
                  <H2 className="mt-5 !text-[clamp(1.75rem,3.4vw,2.5rem)]">
                    Built to <Hi>move the needle</Hi> where it matters.
                  </H2>
                  <div className="mt-6 space-y-5">
                    {paragraphs.map((p) => (
                      <p key={p.bold} className="text-[16px] leading-[26px]">
                        <span className="font-medium text-foreground">{p.bold}</span>{" "}
                        <span className="text-foreground/65">{p.text}</span>
                      </p>
                    ))}
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2 lg:mt-auto lg:pt-8" aria-label="Markets we work in">
                    {markets.map((m) => (
                      <li key={m} className="r-20 bg-[#f3f3f5] px-3 py-1.5 text-[13px] font-medium text-foreground/70">
                        {m === "the US" ? "US" : m === "the Middle East" ? "Middle East" : m}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </div>
          </Tray>
        </Section>

        {/* VALUES */}
        <Section id="values">
          <SectionHeader
            chip="Our values"
            title={
              <>
                Built on <Hi>unshakeable values</Hi>
              </>
            }
          />
          <Tray>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-4">
              {values.map(({ icon: Icon, title, desc }, i) => (
                <li key={title}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <Card className="flex h-full flex-col p-6 md:p-7">
                      <span className="r-12 flex h-11 w-11 items-center justify-center bg-kola-soft text-kola" aria-hidden="true">
                        <Icon size={20} strokeWidth={1.8} />
                      </span>
                      <h3 className="mt-6 font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">{title}</h3>
                      <p className="mt-2 text-[15px] leading-[23px] text-foreground/60">{desc}</p>
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Tray>
        </Section>

        {/* THE NUMBERS */}
        <Section id="numbers" label="Results in numbers">
          <Reveal>
            <div className="r-28 kola-panel px-5 py-10 text-white md:px-12 md:py-14">
              <h2 className="sr-only">Results in numbers</h2>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-0 lg:divide-x lg:divide-white/10">
                {stats.map((s) => (
                  <div key={s.label} className="flex flex-col-reverse items-center text-center lg:px-6">
                    <dt className="mt-3">
                      <span className="block text-[15px] font-medium">{s.label}</span>
                      <span className="mt-0.5 block text-[13px] text-white/60">{s.sub}</span>
                    </dt>
                    <dd className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-medium leading-none tracking-[-0.04em]">
                      <AnimatedCounter value={s.target} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </Section>

        {/* WHAT WE DO */}
        <Section id="what-we-do">
          <SectionHeader
            chip="What we do"
            title={
              <>
                What we do, <Hi>engineered for impact.</Hi>
              </>
            }
          />
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
            {capabilities.map((cap, i) => (
              <li key={cap.num}>
                <Reveal delay={(i % 2) * 0.06} className="h-full">
                  <Card className="flex h-full flex-col p-6 md:p-8">
                    <span className="r-20 self-start bg-[#f3f3f5] px-3 py-1.5 text-[12px] font-semibold leading-none text-foreground/60" aria-hidden="true">
                      {cap.num}
                    </span>
                    <h3 className="mt-6 font-display text-[23px] font-medium leading-tight tracking-[-0.03em]">{cap.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-[24px] text-foreground/60">{cap.desc}</p>
                  </Card>
                </Reveal>
              </li>
            ))}
          </ul>
        </Section>

        {/* HOW WE WORK */}
        <Section id="how-we-work">
          <SectionHeader
            chip="How we work"
            title={
              <>
                How we work, <Hi>start to scale.</Hi>
              </>
            }
          />
          <Tray>
            <ol className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3">
              {processSteps.map((item, i) => (
                <li key={item.step}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <Card className="flex h-full flex-col p-6 md:p-8">
                      <span
                        className="keep-round flex h-11 w-11 items-center justify-center bg-kola text-[14px] font-semibold text-white"
                        aria-hidden="true"
                      >
                        {item.step}
                      </span>
                      <h3 className="mt-6 font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">{item.title}</h3>
                      <p className="mt-2 text-[15px] leading-[23px] text-foreground/60">{item.desc}</p>
                    </Card>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Tray>
        </Section>

        {/* CTA */}
        <CtaPanel
          title={
            <>
              Ready to elevate your digital presence?
            </>
          }
        >
          <button type="button" onClick={openContact} className={btn.light}>
            Schedule a Discovery Call <Arrow />
          </button>
        </CtaPanel>
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

export default AboutPage;
