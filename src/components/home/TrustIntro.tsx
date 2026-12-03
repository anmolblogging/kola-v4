import { Link } from "react-router-dom";
import { Check, X, Bot, Globe, Magnet, Megaphone, Palette, PenLine, Search, Smartphone, Target } from "lucide-react";
import { Arrow, Card, Chip, Container, CountUp, Hi, Reveal, ScrollText, Section, SectionHeader, Tray, btn } from "./ui";

const LOGOS = [
  { src: "/logos/roy-infra.svg", alt: "Roy Infra" },
  { src: "/logos/veena-developers.svg", alt: "Veena Developers" },
  { src: "/logos/tazaari.svg", alt: "Tazaari" },
  { src: "/logos/vayu-valves.svg", alt: "Vayu Valves" },
  { src: "/logos/purva-desai.svg", alt: "Purva Desai Company" },
  { src: "/logos/premier-league-news-now.svg", alt: "Premier League News Now" },
];

const MARKETS = ["India", "Australia", "United Kingdom", "UAE", "United States", "Europe"];
const SERVICE_ICONS = [Globe, Search, Target, Magnet, Bot, Megaphone, PenLine, Palette, Smartphone];
const VALUES = ["Results driven", "Innovation first", "Client centric", "Quality in the details"];

const COMPARE = [
  ["Separate vendors for web, SEO and ads", "One team for your website, search and growth"],
  ["A template with your logo on it", "Built around your business goals"],
  ["SEO bolted on after launch", "SEO-ready from the first page"],
  ["Invisible to ChatGPT and Gemini", "Optimised for AI search (AEO & GEO)"],
  ["Reports only when you chase", "Clear performance reports every month"],
  ["A different contact every time", "One dedicated account manager"],
];

const TrustIntro = () => (
  <>
    {/* Client logos: one calm row, label between hairlines */}
    <section aria-label="Clients" className="pb-10 md:pb-14">
      <Container>
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-black/10" />
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/50">
              Trusted by <span className="text-foreground">199+ brands</span> across 6 markets
            </p>
            <span className="h-px flex-1 bg-black/10" />
          </div>
          <ul className="mt-6 md:mt-8 grid grid-cols-3 md:grid-cols-6 items-center gap-x-6 gap-y-4">
            {LOGOS.map((l) => (
              <li key={l.alt} className="flex h-20 md:h-24 items-center justify-center">
                <img
                  src={l.src}
                  alt={l.alt}
                  loading="lazy"
                  className="h-full w-full object-contain brightness-0 opacity-45 transition-opacity duration-300 hover:opacity-90"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>

    {/* About: statement, then a bento of facts */}
    <Section id="about">
      <div className="mx-auto flex max-w-[980px] flex-col items-center text-center">
        <Reveal>
          <Chip>About Kola</Chip>
        </Reveal>
        <ScrollText
          className="mt-6 font-display text-[clamp(1.75rem,3.9vw,3rem)] font-medium leading-[1.14] tracking-[-0.035em]"
          parts={[
            { t: "Kola is a Mumbai-based web and growth studio. We build your website," },
            { t: "get it found on Google and AI search,", accent: true },
            { t: "and turn that traffic" },
            { t: "into customers.", accent: true },
          ]}
        />
      </div>

      <Tray className="mt-10 md:mt-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-3">
          {/* Headline stat */}
          <Reveal className="md:row-span-2">
            <div className="r-20 kola-panel flex h-full min-h-[300px] flex-col justify-between p-7 md:p-8 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60">Since day one</p>
              <div>
                <CountUp
                  value="199+"
                  className="block font-display text-[clamp(4.5rem,9vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em] tabular-nums"
                />
                <p className="mt-4 max-w-[22ch] text-[17px] leading-snug text-white/75">
                  brands built, ranked and grown by one team.
                </p>
                <Link to="/about" className={`${btn.light} mt-7`}>
                  More about us
                  <Arrow />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Markets */}
          <Reveal delay={0.06}>
            <Card className="flex h-full flex-col p-7 md:p-8">
              <CountUp value="6" className="font-display text-[56px] font-medium leading-none tracking-[-0.05em]" />
              <p className="mt-2 text-[15px] text-foreground/60">markets we work across</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                {MARKETS.map((m) => (
                  <li key={m} className="r-20 bg-[#f3f3f5] px-2.5 py-1 text-[12.5px] font-medium text-foreground/75">
                    {m}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Services */}
          <Reveal delay={0.12}>
            <Card className="flex h-full flex-col p-7 md:p-8">
              <CountUp value="9" className="font-display text-[56px] font-medium leading-none tracking-[-0.05em]" />
              <p className="mt-2 text-[15px] text-foreground/60">services, one point of contact</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-6" aria-hidden="true">
                {SERVICE_ICONS.map((Icon, i) => (
                  <li key={i} className="r-12 flex h-9 w-9 items-center justify-center bg-kola-soft text-kola">
                    <Icon size={17} strokeWidth={1.9} />
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          {/* Values */}
          <Reveal delay={0.18} className="md:col-span-2">
            <Card className="flex h-full flex-col gap-6 p-7 md:p-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[30ch]">
                <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.03em]">How we work with you</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/60">
                  Detail-obsessed, with transparent communication at every step.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                {VALUES.map((v) => (
                  <li key={v} className="flex items-center gap-2.5 text-[15px] font-medium">
                    <span className="keep-round flex h-5 w-5 shrink-0 items-center justify-center bg-kola text-white">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {v}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Tray>
    </Section>

    {/* Why Kola: side-by-side comparison */}
    <Section id="why-kola">
      <SectionHeader
        chip="Why Kola"
        title={
          <>
            What you usually get, versus <Hi>what we do.</Hi>
          </>
        }
        intro="Choosing an agency is hard because so few make it clear how they work. So here it is, side by side."
      />
      <Reveal>
        <Tray className="mx-auto max-w-[920px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
            <Card className="p-6 md:p-8">
              <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-foreground/60">Elsewhere</h3>
              <ul className="mt-5">
                {COMPARE.map(([other]) => (
                  <li key={other} className="flex items-center gap-3 border-t border-black/[0.06] py-3.5 text-[15px] text-foreground/60 md:min-h-[58px]">
                    <X size={15} className="shrink-0 text-foreground/35" />
                    {other}
                  </li>
                ))}
              </ul>
            </Card>
            <div className="r-20 kola-panel p-6 md:p-8 text-white">
              <h3 className="flex items-center gap-2.5 font-display text-[20px] font-medium tracking-[-0.02em]">
                <img src="/KolaFavicon.jpg" alt="" className="r-12 h-7 w-7" />
                Kola
              </h3>
              <ul className="mt-5">
                {COMPARE.map(([, kola]) => (
                  <li key={kola} className="flex items-center gap-3 border-t border-white/10 py-3.5 text-[15px] font-medium md:min-h-[58px]">
                    <span className="keep-round flex h-5 w-5 shrink-0 items-center justify-center bg-white text-foreground">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {kola}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Tray>
      </Reveal>
    </Section>
  </>
);

export default TrustIntro;
