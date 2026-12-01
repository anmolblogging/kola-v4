import { Link } from "react-router-dom";
import { Body, CountUp, H2, Reveal, Section, ScrollText, SectionHeader, btn, BtnChip } from "./ui";

const LOGOS = [
  { src: "/logos/roy-infra.svg", alt: "Roy Infra" },
  { src: "/logos/veena-developers.svg", alt: "Veena Developers" },
  { src: "/logos/tazaari.svg", alt: "Tazaari" },
  { src: "/logos/vayu-valves.svg", alt: "Vayu Valves" },
  { src: "/logos/purva-desai.svg", alt: "Purva Desai Company" },
  { src: "/logos/premier-league-news-now.svg", alt: "Premier League News Now" },
];

const STATS = [
  { value: "199+", label: "Brands served" },
  { value: "6", label: "Markets, India to the UK" },
  { value: "9", label: "Services under one roof" },
  { value: "1", label: "Point of contact for you" },
];

/* Clients and About share one section: proof first, then who we are. */
const TrustIntro = () => (
  <Section id="about" label="Clients and about Kola">
    {/* Clients */}
    <Reveal className="flex flex-col items-center text-center">
      <p className="text-[12px] font-semibold uppercase leading-none tracking-[0.08em] text-foreground/55">
        Trusted by growing businesses
      </p>
      <H2 className="mt-4">199+ founders and brands</H2>
    </Reveal>
    <div className="kola-marquee-wrap fade-edges mt-12 md:mt-14 -mx-5 md:-mx-8 overflow-hidden">
      <ul className="kola-marquee flex w-max items-center" style={{ ["--marquee-speed" as string]: "45s" }}>
        {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
          <li key={i} className="flex h-24 w-40 md:h-28 md:w-52 shrink-0 items-center justify-center px-4">
            <img
              src={l.src}
              alt={i < LOGOS.length ? l.alt : ""}
              aria-hidden={i >= LOGOS.length}
              loading="lazy"
              className="h-full w-full object-contain brightness-0 opacity-70"
            />
          </li>
        ))}
      </ul>
    </div>

    {/* About */}
    <div className="mt-24 md:mt-32">
      <SectionHeader
        eyebrow="About Kola"
        title="A web and growth studio, built in Mumbai."
        aside={
          <Link to="/about" className={btn.outline}>
            More about us
            <BtnChip on="outline" />
          </Link>
        }
      />
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16">
        <ScrollText
          text="We build your website, get it found on Google and AI search, and turn the traffic into customers. One team handles all of it, so nothing gets lost between agencies and you always know who to call."
          className="font-display text-[clamp(1.5rem,2.6vw,2.125rem)] font-bold leading-[1.22] tracking-[-0.03em]"
        />
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 border-t border-foreground">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`border-b border-foreground/20 py-6 ${i % 2 === 1 ? "pl-6 border-l" : "pr-6"}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp
                    value={s.value}
                    className="block font-display text-[clamp(2.5rem,4vw,3.25rem)] font-extrabold leading-none tracking-[-0.05em] tabular-nums"
                  />
                  <Body className="mt-3 !text-[14px] !leading-[20px]">{s.label}</Body>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </div>
  </Section>
);

export default TrustIntro;
