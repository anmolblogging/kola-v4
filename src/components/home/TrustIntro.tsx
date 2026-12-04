import { Link } from "react-router-dom";
import { Chip, Container, CountUp, Reveal, ScrollText, Section, TextLink, line } from "./ui";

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
    {/* Client logos: a slow marquee between two hairlines, held to the container width */}
    <section aria-label="Clients" data-tone="grey">
      <Container>
        <div className={`kola-marquee-wrap fade-edges overflow-hidden border-y ${line}`}>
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

    {/* About: one very large statement, then three huge numbers on hairlines */}
    <Section id="about" tone="grey">
      <h2 className="sr-only">About Kola</h2>
      <div aria-hidden="true">
        <Chip>About Kola</Chip>
      </div>

      <ScrollText
        parts={STATEMENT}
        className="mt-7 md:mt-9 font-display text-[clamp(2rem,5.3vw,4.5rem)] font-medium leading-[1.07] tracking-[-0.045em]"
      />

      <Reveal className="mt-10 md:mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-foreground/65">
          {VALUES.map((v) => (
            <li key={v} className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 bg-kola" aria-hidden="true" />
              {v}
            </li>
          ))}
        </ul>
        <Link to="/about" className="shrink-0 self-start md:self-auto">
          <TextLink>More about us</TextLink>
        </Link>
      </Reveal>

      <Reveal>
        <dl className={`mt-12 md:mt-20 grid grid-cols-1 border-t ${line} sm:grid-cols-3`}>
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className={`flex flex-col py-8 sm:py-0 sm:pt-10 md:pt-12 ${line} ${
                i > 0 ? "border-t sm:border-t-0 sm:border-l sm:pl-6 md:pl-10" : ""
              } ${i < FACTS.length - 1 ? "sm:pr-6 md:pr-10" : ""}`}
            >
              <dt className="order-2 mt-5 md:mt-7">
                <span className="block font-display text-[19px] md:text-[21px] font-medium leading-snug tracking-[-0.02em]">
                  {f.label}
                </span>
                <span className="mt-1.5 block max-w-[30ch] text-[15px] leading-[23px] text-foreground/60">{f.detail}</span>
              </dt>
              <dd className="order-1">
                <CountUp
                  value={f.value}
                  className="block font-display text-[clamp(4.5rem,10.5vw,9rem)] font-medium leading-[0.86] tracking-[-0.065em] tabular-nums"
                />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  </>
);

export default TrustIntro;
