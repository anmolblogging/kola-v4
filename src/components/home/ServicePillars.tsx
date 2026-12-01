import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container, Eyebrow, Heading, Reveal, btnPrimary, arrowNudge } from "./ui";

/* The nine services, grouped by the job they do for a client. */
const PILLARS = [
  {
    n: "A",
    title: "Build",
    line: "A website or app that loads fast, looks credible and is ready to rank.",
    services: [
      { name: "Website Development", href: "/services#web-dev" },
      { name: "Mobile App Development", href: "/services#mobile-app-development" },
      { name: "Brand Identity & Design", href: "/services#brand-identity" },
    ],
  },
  {
    n: "B",
    title: "Get found",
    line: "Show up on Google and get recommended by ChatGPT, Gemini and Perplexity.",
    services: [
      { name: "SEO, AEO & GEO", href: "/services#seo-aeo" },
      { name: "Content Creation & Strategy", href: "/services#content-strategy" },
      { name: "Social Media Marketing", href: "/services#social-media" },
    ],
  },
  {
    n: "C",
    title: "Grow",
    line: "Turn visitors into enquiries and enquiries into paying customers.",
    services: [
      { name: "Performance Marketing", href: "/services#performance-marketing" },
      { name: "Lead Generation & Conversion", href: "/services#lead-gen" },
      { name: "AI Automation", href: "/services#ai-automation" },
    ],
  },
];

const ServicePillars = () => (
  <section id="services" className="py-20 md:py-28 border-t border-border">
    <Container>
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
        <Reveal className="max-w-[760px]">
          <Eyebrow n="02">What we do</Eyebrow>
          <Heading className="mt-6" lead="Everything your brand needs online," strong="from one team." />
        </Reveal>
        <Reveal delay={0.1}>
          <Link to="/services" className={btnPrimary}>
            All services
            <ArrowRight size={15} className={arrowNudge} />
          </Link>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="h-full">
            <article className="flex h-full flex-col bg-white border border-border p-7 md:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
                <span className="h-2 w-2 bg-foreground" aria-hidden="true" />
              </div>
              <h3 className="mt-10 md:mt-14 font-display text-[clamp(1.9rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.035em]">
                {p.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground max-w-[34ch]">{p.line}</p>

              <ul className="mt-8 md:mt-10 border-t border-border">
                {p.services.map((s) => (
                  <li key={s.name} className="border-b border-border">
                    <Link
                      to={s.href}
                      className="group flex items-center justify-between gap-4 py-4 text-[15px] font-medium text-foreground"
                    >
                      {s.name}
                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-muted-foreground transition-all duration-300 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Container>
  </section>
);

export default ServicePillars;
