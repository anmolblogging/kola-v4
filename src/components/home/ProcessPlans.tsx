import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow, Heading, Reveal, btnOnDark, btnPrimary, arrowNudge } from "./ui";

const STEPS = [
  { n: "01", title: "Discover", desc: "A free call to understand your business, your customers and what success looks like." },
  { n: "02", title: "Plan", desc: "A clear plan with scope, timeline and the numbers we will be measured on." },
  { n: "03", title: "Build", desc: "Design, development and content, shared with you at every milestone." },
  { n: "04", title: "Grow", desc: "Launch, then keep improving rankings, leads and revenue month after month." },
];

const PLANS = [
  {
    name: "Monthly Retainer",
    tagline: "Ongoing strategy, execution and reporting, managed for you every month.",
    bestFor: "For brands that want steady growth",
    features: [
      "Dedicated account manager",
      "Monthly performance reports",
      "Unlimited strategy requests",
      "Priority support",
      "Flexible engagement terms",
    ],
    cta: "Book a free call",
    dark: true,
  },
  {
    name: "One-Time Project",
    tagline: "A website, launch or campaign delivered end to end, with a fixed scope.",
    bestFor: "For a clear goal and timeline",
    features: ["Clearly defined scope", "Fixed timeline", "Dedicated project manager", "Regular milestone updates"],
    cta: "Request a proposal",
    dark: false,
  },
];

const ProcessPlans = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Process — the one near-black band on the page */}
      <section id="process" className="bg-foreground text-white py-20 md:py-28">
        <Container>
          <Reveal className="max-w-[760px]">
            <Eyebrow n="04" light>
              How we work
            </Eyebrow>
            <Heading className="mt-6" light lead="A simple process," strong="with no surprises along the way." />
          </Reveal>

          <ol className="mt-14 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/15 border border-white/15">
            {STEPS.map((s, i) => (
              <li key={s.n} className="bg-foreground">
                <Reveal delay={i * 0.08} className="h-full p-7 md:p-8 pb-10 md:pb-12">
                  <span className="font-mono text-xs text-white/45">{s.n}</span>
                  <h3 className="mt-10 font-display text-2xl md:text-[28px] font-semibold tracking-[-0.025em]">{s.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/60 max-w-[32ch]">{s.desc}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Ways to work with us */}
      <section id="pricing" className="py-20 md:py-28">
        <Container>
          <Reveal className="max-w-[760px]">
            <Eyebrow n="05">Ways to work with us</Eyebrow>
            <Heading className="mt-6" lead="Two ways to start." strong="Pick what fits your goal." />
          </Reveal>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-5">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col border p-7 sm:p-10 md:p-12 ${
                    p.dark ? "bg-foreground text-white border-foreground" : "bg-white text-foreground border-border"
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                      p.dark ? "text-white/50" : "text-muted-foreground"
                    }`}
                  >
                    {p.bestFor}
                  </p>
                  <h3 className="mt-8 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold leading-none tracking-[-0.035em]">
                    {p.name}
                  </h3>
                  <p className={`mt-4 text-[15px] leading-relaxed max-w-[44ch] ${p.dark ? "text-white/65" : "text-muted-foreground"}`}>
                    {p.tagline}
                  </p>

                  <ul className={`mt-10 mb-10 border-t ${p.dark ? "border-white/15" : "border-border"}`}>
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-3 border-b py-3.5 text-[15px] ${
                          p.dark ? "border-white/15 text-white/90" : "border-border text-foreground/85"
                        }`}
                      >
                        <Check size={16} className="shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className={`${p.dark ? btnOnDark : btnPrimary} mt-auto self-stretch sm:self-start`}
                  >
                    {p.cta}
                    <ArrowRight size={15} className={arrowNudge} />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default ProcessPlans;
