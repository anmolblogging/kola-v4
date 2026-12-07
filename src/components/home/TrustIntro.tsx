import { Link } from "react-router-dom";
import { Award, Globe2, Layers } from "lucide-react";
import { Arrow, btn, Chip, Container, CountUp, Reveal, ScrollText, Section } from "./ui";

const LOGOS = [
  { src: "/logos/roy-infra.svg", alt: "Roy Infra" },
  { src: "/logos/veena-developers.svg", alt: "Veena Developers" },
  { src: "/logos/tazaari.svg", alt: "Tazaari" },
  { src: "/logos/vayu-valves.svg", alt: "Vayu Valves" },
  { src: "/logos/purva-desai.svg", alt: "Purva Desai Company" },
  { src: "/logos/premier-league-news-now.svg", alt: "Premier League News Now" },
];

const VALUES = ["Results driven", "Innovation first", "Client centric", "Quality in the details"];

const FACTS = [
  { value: "199+", label: "Brands served", detail: "Built, ranked and grown by one team." },
  { value: "6", label: "Markets", detail: "India, Australia, the UK, the UAE, the US and Europe." },
  { value: "9", label: "Services", detail: "Website, search, ads, content and automation, with one point of contact." },
];

const STATEMENT = [
  { t: "Kola is a Mumbai-based web and growth studio. We build your website," },
  { t: "get it found on Google and AI search,", accent: true },
  { t: "and turn that traffic" },
  { t: "into customers.", accent: true },
];

const TrustIntro = () => (
  <>
    {/* Client logos: a slow marquee, held to the container width */}
    <section aria-label="Clients" data-tone="grey" className="pt-6 md:pt-10">
      <Container>
        <div className="kola-marquee-wrap fade-edges overflow-hidden">
          <ul className="kola-marquee flex w-max items-center" style={{ ["--marquee-speed" as string]: "40s" }}>
            {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
              <li key={i} className="flex h-20 w-36 md:h-24 md:w-48 shrink-0 items-center justify-center px-4 md:px-6">
                <img
                  src={l.src}
                  alt={i < LOGOS.length ? l.alt : ""}
                  aria-hidden={i >= LOGOS.length}
                  loading="lazy"
                  className="h-full w-full object-contain brightness-0 opacity-50 transition-opacity duration-300 hover:opacity-90"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>

    {/* About: asymmetric split with statement & values on the left, stat stack on the right */}
    <Section id="about" tone="grey">
      <h2 className="sr-only">About Kola</h2>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch lg:gap-14">
        {/* Left: eyebrow, statement, values & link */}
        <div className="flex flex-col">
          <div aria-hidden="true">
            <Chip>About Kola</Chip>
          </div>

          <ScrollText
            parts={STATEMENT}
            className="mt-6 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.035em]"
          />

          <Reveal className="mt-8 flex flex-col gap-5 lg:mt-auto lg:pt-8">
            <ul className="flex flex-wrap items-center gap-2">
              {VALUES.map((v) => (
                <li
                  key={v}
                  className="r-20 inline-flex items-center gap-2 border border-foreground/[0.12] bg-white/70 px-3.5 py-1.5 text-[13px] font-medium text-foreground/75"
                >
                  <span className="h-1.5 w-1.5 shrink-0 bg-kola" aria-hidden="true" />
                  {v}
                </li>
              ))}
            </ul>
            <div>
              <Link to="/about" className={btn.primary}>
                More about us
                <Arrow />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Right: bento stat showcase */}
        <Reveal delay={0.08} className="grid grid-cols-2 gap-3 lg:h-full lg:grid-rows-[1.1fr_1fr]">
          {/* Featured flagship stat */}
          <div className="kola-panel r-14 col-span-2 flex items-center justify-between gap-4 px-5 py-4 md:px-6 md:py-5 text-white card-shadow">
            <div>
              <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white/60">
                <span className="h-1.5 w-1.5 bg-[#aaa4ff]" aria-hidden="true" />
                Track record
              </span>
              <CountUp
                value={FACTS[0].value}
                className="mt-1.5 block font-display text-[clamp(2rem,3.6vw,2.75rem)] font-medium leading-none tracking-[-0.045em] text-white tabular-nums"
              />
              <span className="mt-1.5 block font-display text-[16px] font-medium tracking-[-0.02em] text-white">
                {FACTS[0].label}
              </span>
              <span className="mt-0.5 block text-[13px] leading-[18px] text-white/65">
                {FACTS[0].detail}
              </span>
            </div>
            <span className="r-12 hidden sm:inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-white/10 text-[#aaa4ff]">
              <Award size={19} strokeWidth={1.6} aria-hidden="true" />
            </span>
          </div>

          {/* Secondary stats */}
          {[
            { fact: FACTS[1], Icon: Globe2 },
            { fact: FACTS[2], Icon: Layers },
          ].map(({ fact, Icon }) => (
            <div
              key={fact.label}
              className="r-14 flex flex-col justify-between border border-foreground/[0.08] bg-white p-4 md:p-4.5 card-shadow transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between gap-2">
                <CountUp
                  value={fact.value}
                  className="block font-display text-[clamp(1.75rem,2.8vw,2.25rem)] font-medium leading-none tracking-[-0.045em] text-kola tabular-nums"
                />
                <span className="r-12 inline-flex h-7 w-7 shrink-0 items-center justify-center bg-kola/[0.08] text-kola">
                  <Icon size={14} strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2.5">
                <span className="block font-display text-[15px] font-medium leading-snug tracking-[-0.02em] text-foreground">
                  {fact.label}
                </span>
                <span className="mt-0.5 block text-[12px] leading-[17px] text-foreground/60">
                  {fact.detail}
                </span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  </>
);

export default TrustIntro;
