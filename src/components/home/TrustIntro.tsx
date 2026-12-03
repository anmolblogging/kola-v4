import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Arrow, Chip, CountUp, Reveal, ScrollText, Section, btn } from "./ui";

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

const TrustIntro = () => (
  <>
    {/* Client logos: a slow marquee, pauses on hover */}
    <section aria-label="Clients" className="pb-10 md:pb-14">
      <div className="kola-marquee-wrap fade-edges overflow-hidden">
        <ul className="kola-marquee flex w-max items-center" style={{ ["--marquee-speed" as string]: "40s" }}>
          {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
            <li key={i} className="flex h-20 w-40 md:h-24 md:w-56 shrink-0 items-center justify-center px-5 md:px-8">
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
    </section>

    {/* About: open, editorial. Statement on the left, three plain facts on the right. No cards. */}
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20">
        <div>
          <Reveal>
            <Chip>About Kola</Chip>
          </Reveal>
          <ScrollText
            className="mt-6 font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.035em]"
            parts={[
              { t: "Kola is a Mumbai-based web and growth studio. We build your website," },
              { t: "get it found on Google and AI search,", accent: true },
              { t: "and turn that traffic" },
              { t: "into customers.", accent: true },
            ]}
          />
          <Reveal delay={0.1}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
              {VALUES.map((v) => (
                <li key={v} className="flex items-center gap-2 text-[15px] font-medium text-foreground/75">
                  <Check size={15} strokeWidth={2.5} className="text-kola" />
                  {v}
                </li>
              ))}
            </ul>
            <Link to="/about" className={`${btn.dark} mt-9`}>
              More about us
              <Arrow />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <dl className="border-t border-foreground/15">
            {FACTS.map((f) => (
              <div key={f.label} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-6 border-b border-foreground/15 py-7 md:py-8">
                <dd className="order-1">
                  <CountUp
                    value={f.value}
                    className="block font-display text-[clamp(3.25rem,6.5vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.06em] tabular-nums"
                  />
                </dd>
                <dt className="order-2">
                  <span className="block font-display text-[19px] font-medium leading-snug tracking-[-0.02em]">{f.label}</span>
                  <span className="mt-1.5 block text-[14.5px] leading-[22px] text-foreground/60">{f.detail}</span>
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  </>
);

export default TrustIntro;
