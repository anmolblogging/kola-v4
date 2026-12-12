import { Body, Chip, Reveal, Section, lineDark } from "./ui";

const REASONS = [
  {
    title: "Found on Google and in AI answers",
    meta: "SEO · AEO · GEO",
    desc: "Every site is built SEO-ready from day one, then structured so search engines and AI tools like ChatGPT, Gemini, and Perplexity cite your brand accurately.",
  },
  {
    title: "One team across nine disciplines",
    meta: "Full-stack delivery",
    desc: "Websites, search, paid acquisition, content, and automation under one roof, so strategy and execution never fracture between separate vendors.",
  },
  {
    title: "Clear reporting every month",
    meta: "Measured outcomes",
    desc: "Traffic, qualified leads, and conversion cost presented in plain numbers each month—never vanity metrics or opaque slide decks.",
  },
  {
    title: "One dedicated point of contact",
    meta: "Direct communication",
    desc: "An account lead who knows your business, roadmap, and priorities directly. No ticket queues or chasing five people for one answer.",
  },
  {
    title: "Agreed scope and fixed milestones",
    meta: "Transparent timeline",
    desc: "Deliverables, review dates, and success criteria are settled before work begins, with milestone sign-offs at every stage.",
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

/* Dark full-width band: clean numbered editorial rows divided by 1px hairlines. */
const WhyKola = () => (
  <Section id="why-kola" tone="dark">
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal>
          <Chip dark>Why Kola</Chip>
          <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.1rem,4.8vw,3.75rem)] font-medium leading-[1.03] tracking-[-0.045em] text-balance text-white">
            Built to be found. Run by one team.
          </h2>
          <Body dark className="mt-5 max-w-[38ch]">
            Five standards we hold on every engagement, regardless of project size or market.
          </Body>
        </Reveal>
      </div>

      <ol className={`border-b ${lineDark}`}>
        {REASONS.map((r, i) => (
          <li key={r.title} className={`border-t ${lineDark} py-7 md:py-8`}>
            <Reveal delay={i * 0.05} className="grid grid-cols-1 gap-3 sm:grid-cols-[3.25rem_minmax(0,1fr)] sm:gap-x-5">
              <span className="font-display text-[14px] font-medium tabular-nums text-kola-dark sm:pt-1">
                {num(i)}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[21px] font-medium leading-[1.2] tracking-[-0.03em] text-white md:text-[23px]">
                    {r.title}
                  </h3>
                  <span className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-white/45">
                    {r.meta}
                  </span>
                </div>
                <p className="mt-2.5 max-w-[56ch] text-[15px] leading-[24px] text-white/65">{r.desc}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </Section>
);

export default WhyKola;
