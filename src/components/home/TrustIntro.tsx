import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Arrow, btn, CountUp, Reveal, Section } from "./ui";

const LOGOS = [
  { src: "/logos/roy-infra.svg", alt: "Roy Infra" },
  { src: "/logos/veena-developers.svg", alt: "Veena Developers" },
  { src: "/logos/tazaari.svg", alt: "Tazaari" },
  { src: "/logos/vayu-valves.svg", alt: "Vayu Valves" },
  { src: "/logos/purva-desai.svg", alt: "Purva Desai Company" },
  { src: "/logos/premier-league-news-now.svg", alt: "Premier League News Now" },
];

const PRINCIPLES = [
  {
    num: "01",
    label: "Results driven",
    note: "Every website, campaign, and piece of copy is measured on traffic, qualified leads, and conversion return.",
  },
  {
    num: "02",
    label: "Innovation first",
    note: "Built for modern search—pairing technical Google SEO with AI answer engine visibility across ChatGPT and Gemini.",
  },
  {
    num: "03",
    label: "Client centric",
    note: "One dedicated point of contact who knows your roadmap, with transparent monthly reporting and zero agency runaround.",
  },
  {
    num: "04",
    label: "Quality in the details",
    note: "Fast mobile load times, clean code architecture, and tight typography on every screen before anything ships.",
  },
];

const CLIENT_MONOGRAMS = ["RI", "VD", "TZ", "VV", "PD"];
const MARKET_CODES = ["IN", "AU", "UK", "AE", "US", "EU"];

const TrustIntro = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PRINCIPLES[activeIdx];

  return (
    <>
      {/* Client logos: slow marquee */}
      <section aria-label="Clients" data-tone="grey" className="pt-6 md:pt-10">
        <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
          <div className="kola-marquee-wrap fade-edges overflow-hidden">
            <ul className="kola-marquee flex w-max items-center" style={{ ["--marquee-speed" as string]: "40s" }}>
              {[...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS].map((l, i) => (
                <li key={i} className="flex h-20 w-36 shrink-0 items-center justify-center px-4 md:h-24 md:w-48 md:px-6">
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
        </div>
      </section>

      {/* About: Framer-style Asymmetric 12-Col Studio Bento */}
      <Section id="about" tone="grey" bleed>
        <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
          <h2 className="sr-only">About Kola</h2>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            {/* Left 7 cols: White Narrative & Interactive Principles Card */}
            <Reveal className="lg:col-span-7">
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-black/[0.08] bg-white p-7 shadow-[0_6px_28px_-14px_rgba(0,0,0,0.08)] md:p-10">
                <div>
                  <p className="font-display text-[clamp(1.65rem,2.9vw,2.45rem)] font-medium leading-[1.16] tracking-[-0.035em] text-foreground">
                    Kola is a Mumbai-based web and growth studio. We build your website,{" "}
                    <span className="text-kola">get it found on Google and AI search,</span> and turn that traffic into customers.
                  </p>
                </div>

                {/* Interactive Studio Principles Explorer */}
                <div className="mt-10 border-t border-black/[0.08] pt-7">
                  <div className="flex flex-wrap gap-2">
                    {PRINCIPLES.map((p, idx) => {
                      const isOn = activeIdx === idx;
                      return (
                        <button
                          key={p.num}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          aria-pressed={isOn}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-medium transition-all duration-200 ${
                            isOn
                              ? "border-[#121629] bg-[#121629] text-white"
                              : "border-black/[0.1] bg-[#F7F7F8] text-foreground/70 hover:border-black/25 hover:text-foreground"
                          }`}
                        >
                          <span className={`font-display text-[11px] tabular-nums ${isOn ? "text-kola-dark" : "text-kola"}`}>
                            {p.num}
                          </span>
                          {p.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div className="min-h-[48px] max-w-[48ch]">
                      <AnimatePresence mode="wait">
                        <motion.p
                          key={current.num}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="text-[14.5px] leading-[23px] text-foreground/65"
                        >
                          {current.note}
                        </motion.p>
                      </AnimatePresence>
                    </div>

                    <Link to="/about" className={`${btn.primary} shrink-0`}>
                      More about us
                      <Arrow />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Right 5 cols: Asymmetric Color-Blocked Metric Bento */}
            <div className="grid grid-cols-2 gap-5 lg:col-span-5">
              {/* Top span-2: Midnight Navy Flagship Stat */}
              <Reveal delay={0.05} className="col-span-2">
                <article className="flex h-full flex-col justify-between rounded-[24px] bg-[#121629] p-7 text-white shadow-[0_18px_44px_-20px_rgba(18,22,41,0.45)] md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <CountUp
                        value="199+"
                        className="block font-display text-[clamp(2.85rem,4.4vw,3.75rem)] font-semibold leading-none tracking-[-0.045em] text-white tabular-nums"
                      />
                      <h3 className="mt-2.5 font-display text-[19px] font-semibold tracking-[-0.02em] text-white">
                        Brands served
                      </h3>
                    </div>

                    <div className="flex -space-x-2 pt-1">
                      {CLIENT_MONOGRAMS.map((m) => (
                        <span
                          key={m}
                          className="keep-round flex h-8 w-8 items-center justify-center border-2 border-[#121629] bg-white/[0.12] font-display text-[10px] font-semibold text-white/85"
                        >
                          {m}
                        </span>
                      ))}
                      <span className="keep-round flex h-8 items-center justify-center border-2 border-[#121629] bg-kola px-2.5 font-display text-[10px] font-semibold tabular-nums text-white">
                        +194
                      </span>
                    </div>
                  </div>

                  <p className="mt-6 border-t border-white/[0.12] pt-4 text-[14px] leading-[21px] text-white/65">
                    Built, ranked and grown worldwide by one cohesive studio team.
                  </p>
                </article>
              </Reveal>

              {/* Bottom-left: #3A3ABE Kola Blue Stat */}
              <Reveal delay={0.1}>
                <article className="flex h-full flex-col justify-between rounded-[22px] bg-kola p-6 text-white shadow-[0_18px_40px_-20px_rgba(58,58,190,0.5)] md:p-7">
                  <div>
                    <CountUp
                      value="6"
                      className="block font-display text-[clamp(2.4rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.045em] text-white tabular-nums"
                    />
                    <h3 className="mt-2.5 font-display text-[17px] font-semibold tracking-[-0.02em] text-white">
                      Global markets
                    </h3>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-1 border-t border-white/[0.2] pt-4">
                    {MARKET_CODES.map((code) => (
                      <span
                        key={code}
                        className="rounded-md bg-white/[0.16] px-2 py-0.5 font-display text-[10.5px] font-semibold tracking-[0.06em] text-white"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>

              {/* Bottom-right: Crisp White Stat */}
              <Reveal delay={0.14}>
                <article className="flex h-full flex-col justify-between rounded-[22px] border border-black/[0.08] bg-white p-6 shadow-[0_6px_28px_-14px_rgba(0,0,0,0.08)] md:p-7">
                  <div>
                    <CountUp
                      value="9"
                      className="block font-display text-[clamp(2.4rem,3.6vw,3.1rem)] font-semibold leading-none tracking-[-0.045em] text-foreground tabular-nums"
                    />
                    <h3 className="mt-2.5 font-display text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                      Core services
                    </h3>
                  </div>

                  <p className="mt-6 border-t border-black/[0.08] pt-4 text-[13px] leading-[19px] text-foreground/60">
                    Web, SEO, ads &amp; AI under one contact.
                  </p>
                </article>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default TrustIntro;
