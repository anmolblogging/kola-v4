import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Arrow, Chip, Container, CountUp, Reveal, Section, Tray, btn } from "./ui";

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
    {/* Client logos: a slow marquee, kept to the same width as every other section */}
    <section aria-label="Clients" className="pb-10 md:pb-14">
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

    {/* About: one dark statement card beside one white card of facts */}
    <Section id="about">
      <Reveal>
        <Tray>
          <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-2 md:gap-3">
            <div className="r-20 kola-panel relative flex flex-col overflow-hidden p-7 text-white sm:p-10 md:p-12">
              <img
                src="/KolaFavicon.jpg"
                alt=""
                aria-hidden="true"
                className="r-28 pointer-events-none absolute -right-16 -top-16 h-64 w-64 rotate-12 opacity-[0.12]"
              />
              <div className="relative">
                <Chip dark>About Kola</Chip>
                <h2 className="mt-7 font-display text-[clamp(1.75rem,3.3vw,2.75rem)] font-medium leading-[1.14] tracking-[-0.035em] text-balance">
                  Kola is a Mumbai-based web and growth studio. We build your website,{" "}
                  <span className="text-[#aaa4ff]">get it found on Google and AI search,</span> and turn that traffic{" "}
                  <span className="text-[#aaa4ff]">into customers.</span>
                </h2>
              </div>
              <ul className="relative mt-10 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:mt-auto lg:pt-12">
                {VALUES.map((v) => (
                  <li key={v} className="flex items-center gap-2.5 text-[15px] font-medium text-white/85">
                    <span className="keep-round flex h-5 w-5 shrink-0 items-center justify-center bg-white text-foreground">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {v}
                  </li>
                ))}
              </ul>
              <Link to="/about" className={`${btn.light} relative mt-9 self-start`}>
                More about us
                <Arrow />
              </Link>
            </div>

            <dl className="r-20 flex flex-col bg-white card-shadow px-7 py-3 sm:px-10 md:px-12 md:py-5">
              {FACTS.map((f, i) => (
                <div
                  key={f.label}
                  className={`flex flex-1 items-center gap-6 py-7 md:gap-8 ${i > 0 ? "border-t border-black/[0.07]" : ""}`}
                >
                  <dd className="order-1 w-[42%] shrink-0">
                    <CountUp
                      value={f.value}
                      className="block font-display text-[clamp(3.25rem,6vw,5.25rem)] font-medium leading-[0.9] tracking-[-0.06em] tabular-nums"
                    />
                  </dd>
                  <dt className="order-2 min-w-0">
                    <span className="block font-display text-[19px] font-medium leading-snug tracking-[-0.02em]">{f.label}</span>
                    <span className="mt-1.5 block text-[14.5px] leading-[22px] text-foreground/60">{f.detail}</span>
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </Tray>
      </Reveal>
    </Section>
  </>
);

export default TrustIntro;
