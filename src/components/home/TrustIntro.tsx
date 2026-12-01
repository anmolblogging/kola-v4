import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Container, Eyebrow, Reveal, btnSecondary, arrowNudge } from "./ui";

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
  { value: "6", label: "Markets, from India to the UK" },
  { value: "9", label: "Services under one roof" },
  { value: "1", label: "Team and one point of contact" },
];

/* Client logos, then who we are in one statement with the numbers beside it. */
const TrustIntro = () => (
  <>
    <section aria-label="Clients" className="border-b border-border">
      <Container className="py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] items-center gap-6 lg:gap-10">
          <p className="text-center lg:text-left text-sm leading-snug text-muted-foreground">
            Trusted by <span className="font-semibold text-foreground">199+ brands</span> across 6 markets
          </p>
          <ul className="grid grid-cols-3 md:grid-cols-6 gap-px bg-border border border-border">
            {LOGOS.map((l) => (
              <li key={l.alt} className="flex h-20 md:h-24 items-center justify-center bg-background px-3">
                <img
                  src={l.src}
                  alt={l.alt}
                  loading="lazy"
                  className="max-h-12 md:max-h-14 w-auto max-w-full object-contain grayscale opacity-75"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>

    <section id="about" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <Eyebrow n="01">Who we are</Eyebrow>
        </Reveal>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-12 lg:gap-20">
          <Reveal>
            <p className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.18] tracking-[-0.025em] text-balance">
              <span className="text-foreground font-semibold">Kola is a Mumbai-based web and growth studio. </span>
              <span className="text-muted-foreground font-medium">
                We build your website, get it found on Google and AI search, and turn the traffic into customers,
                all with one team that answers to you.
              </span>
            </p>
            <Link to="/about" className={`${btnSecondary} mt-10`}>
              More about us
              <ArrowRight size={15} className={arrowNudge} />
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px bg-border border border-border">
              {STATS.map((s) => (
                <div key={s.label} className="bg-white p-6 md:p-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(2.4rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.04em]">
                      {s.value}
                    </span>
                    <span className="mt-3 block text-sm leading-snug text-muted-foreground">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  </>
);

export default TrustIntro;
