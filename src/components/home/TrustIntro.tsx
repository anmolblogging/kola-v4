import { Link } from "react-router-dom";
import { Arrow, btn, Chip, Container, CountUp, line, Reveal, ScrollText, Section } from "./ui";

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
            className="mt-6 font-display text-[clamp(1.6rem,3vw,2.45rem)] font-medium leading-[1.16] tracking-[-0.035em]"
          />

          <Reveal className="mt-8 flex flex-col gap-6 lg:mt-auto lg:pt-8">
            <ul className={`flex flex-wrap items-center gap-x-6 gap-y-2 border-t ${line} pt-5 text-[13.5px] font-medium text-foreground/70`}>
              {VALUES.map((v, idx) => (
                <li key={v} className="inline-flex items-center gap-2">
                  <span className="text-[11px] tabular-nums text-kola">{String(idx + 1).padStart(2, "0")}</span>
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

        {/* Right: open editorial stat grid separated by 1px hairlines */}
        <Reveal delay={0.08} className="flex flex-col justify-between">
          <dl className={`grid grid-cols-2 border-t border-b ${line}`}>
            <div className={`col-span-2 border-b ${line} py-6 md:py-7`}>
              <dt className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-foreground/50">
                Track record
              </dt>
              <dd className="mt-2 flex items-baseline justify-between gap-4">
                <CountUp
                  value={FACTS[0].value}
                  className="font-display text-[clamp(2.5rem,4.5vw,3.5rem)] font-medium leading-none tracking-[-0.045em] text-foreground tabular-nums"
                />
                <span className="font-display text-[17px] font-medium tracking-[-0.02em] text-kola">
                  {FACTS[0].label}
                </span>
              </dd>
              <p className="mt-2 text-[13.5px] leading-[20px] text-foreground/60">
                {FACTS[0].detail}
              </p>
            </div>

            {[FACTS[1], FACTS[2]].map((fact, idx) => (
              <div
                key={fact.label}
                className={`py-6 md:py-7 ${idx === 0 ? "pr-5 md:pr-7" : `border-l ${line} pl-5 md:pl-7`}`}
              >
                <dd className="font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-none tracking-[-0.045em] text-kola tabular-nums">
                  <CountUp value={fact.value} />
                </dd>
                <dt className="mt-3 font-display text-[16px] font-medium leading-snug tracking-[-0.02em] text-foreground">
                  {fact.label}
                </dt>
                <p className="mt-1 text-[13px] leading-[19px] text-foreground/60">
                  {fact.detail}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  </>
);

export default TrustIntro;
