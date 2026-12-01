import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container, CountUp, Eyebrow, Reveal, ScrollText, btnSecondary, arrowNudge } from "./ui";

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
  { value: "1", label: "Team, one point of contact" },
];

const STATEMENT =
  "Kola is a Mumbai-based web and growth studio. We build your website, get it found on Google and AI search, and turn the traffic into customers, with one team that answers to you.";

/* Client logo marquee, then who we are: a statement that lights up as you scroll, and the numbers. */
const TrustIntro = () => (
  <>
    <section aria-label="Clients" className="pt-14 md:pt-20">
      <p className="text-center text-sm text-foreground/55">
        Trusted by <span className="font-semibold text-foreground">199+ brands</span> across 6 markets
      </p>
      <div className="kola-marquee-wrap fade-edges mt-8 md:mt-10 overflow-hidden">
        <ul className="kola-marquee flex w-max items-center" style={{ ["--marquee-speed" as string]: "45s" }}>
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
            <li key={i} className="flex h-16 md:h-20 w-44 md:w-56 shrink-0 items-center justify-center px-6">
              <img
                src={l.src}
                alt={i < LOGOS.length ? l.alt : ""}
                aria-hidden={i >= LOGOS.length}
                loading="lazy"
                className="max-h-14 md:max-h-[72px] w-auto max-w-full object-contain brightness-0 opacity-60"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section id="about" className="py-24 md:py-36">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
          </Reveal>
          <ScrollText
            text={STATEMENT}
            className="mt-8 max-w-[1080px] font-display text-[clamp(1.75rem,3.6vw,3.4rem)] font-semibold leading-[1.12] tracking-[-0.035em] text-foreground"
          />
          <Reveal delay={0.1}>
            <Link to="/about" className={`${btnSecondary} mt-10`}>
              More about us
              <ArrowRight size={15} className={arrowNudge} />
            </Link>
          </Reveal>
        </div>

        <Reveal className="mt-16 md:mt-24">
          <dl className="r-20 grid grid-cols-2 lg:grid-cols-4 overflow-hidden bg-white border border-black/[0.06]">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`p-6 sm:p-8 md:p-10 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l" : ""
                } border-black/[0.06]`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <CountUp
                    value={s.value}
                    className="block font-display text-[clamp(2.6rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums"
                  />
                  <span className="mt-4 block text-sm leading-snug text-foreground/55">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  </>
);

export default TrustIntro;
