import { useState } from "react";
import { ArrowRight, Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow, Heading, Reveal, btnOnDark, btnPrimary, arrowNudge } from "./ui";

const STEPS: { n: string; title: string; desc: string; icon: LucideIcon; points: string[] }[] = [
  {
    n: "01",
    title: "Discover",
    icon: PhoneCall,
    desc: "A free call to understand your business, your customers and what success looks like for you.",
    points: ["Goals and audience", "Current site and search audit", "Competitor check"],
  },
  {
    n: "02",
    title: "Plan",
    icon: Map,
    desc: "A clear plan with scope, timeline and the numbers we will be measured on. No vague promises.",
    points: ["Scope and milestones", "Fixed timeline", "Agreed success metrics"],
  },
  {
    n: "03",
    title: "Build",
    icon: Hammer,
    desc: "Design, development and content, shared with you at every milestone so there are no surprises.",
    points: ["Design and development", "Content and SEO setup", "Review at each milestone"],
  },
  {
    n: "04",
    title: "Grow",
    icon: TrendingUp,
    desc: "Launch, then keep improving rankings, leads and revenue with regular reporting.",
    points: ["Monthly reporting", "Ongoing optimisation", "One point of contact"],
  },
];

const PLANS = [
  {
    name: "Monthly Retainer",
    tagline: "Ongoing strategy, execution and reporting, managed for you every month.",
    bestFor: "For steady growth",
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
    bestFor: "For a clear goal",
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

      {/* Process: heading stays put while the step cards stack over each other */}
      <section id="process" className="py-20 md:py-28">
        <Container>
          <div className="r-20 bg-foreground text-white px-5 py-14 sm:px-10 md:px-14 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <Eyebrow light>How we work</Eyebrow>
                <Heading className="mt-6" light lead="A simple process," strong="with no surprises." />
                <p className="mt-6 max-w-[40ch] text-[15px] leading-relaxed text-white/55">
                  Four steps from the first call to steady growth. You always know what is happening, what comes
                  next and what it is doing for your numbers.
                </p>
                <button type="button" onClick={() => setContactOpen(true)} className={`${btnOnDark} mt-8`}>
                  Book a free call
                  <ArrowRight size={15} className={arrowNudge} />
                </button>
              </div>

              <ol className="flex flex-col gap-5">
                {STEPS.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <li
                      key={s.n}
                      className="r-20 sticky border border-white/10 bg-[#232323] p-6 sm:p-8 md:p-10 shadow-[0_-20px_40px_-20px_rgba(0,0,0,0.6)]"
                      style={{ top: `${110 + i * 22}px` }}
                    >
                      <div className="flex items-start justify-between gap-6">
                        <span className="r-14 flex h-12 w-12 items-center justify-center bg-white text-foreground">
                          <Icon size={21} strokeWidth={1.75} />
                        </span>
                        <span className="font-display text-5xl md:text-6xl font-semibold leading-none tracking-[-0.05em] text-white/10">
                          {s.n}
                        </span>
                      </div>
                      <h3 className="mt-8 font-display text-[28px] md:text-[34px] font-semibold leading-none tracking-[-0.035em]">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-white/60">{s.desc}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.points.map((pt) => (
                          <li key={pt} className="r-20 border border-white/15 px-3 py-1.5 text-[12.5px] text-white/75">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* Ways to work with us */}
      <section id="pricing" className="pb-20 md:pb-28">
        <Container>
          <Reveal className="flex flex-col items-center text-center">
            <Eyebrow>Ways to work with us</Eyebrow>
            <Heading className="mt-6 max-w-[16ch]" lead="Two ways to start." strong="Pick what fits." />
          </Reveal>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1} className="h-full">
                <article
                  className={`r-20 flex h-full flex-col p-7 sm:p-10 md:p-12 ${
                    p.dark ? "bg-foreground text-white" : "bg-white text-foreground border border-black/[0.06]"
                  }`}
                >
                  <span
                    className={`r-20 self-start px-3 py-1 text-[12px] font-medium ${
                      p.dark ? "bg-white/10 text-white/80" : "bg-[#f0f0f0] text-foreground/70"
                    }`}
                  >
                    {p.bestFor}
                  </span>
                  <h3 className="mt-8 font-display text-[clamp(2rem,3.2vw,2.8rem)] font-semibold leading-none tracking-[-0.04em]">
                    {p.name}
                  </h3>
                  <p className={`mt-4 text-[15px] leading-relaxed max-w-[44ch] ${p.dark ? "text-white/60" : "text-foreground/60"}`}>
                    {p.tagline}
                  </p>

                  <ul className="mt-8 mb-10 space-y-3.5">
                    {p.features.map((f) => (
                      <li key={f} className={`flex items-center gap-3 text-[15px] ${p.dark ? "text-white/85" : "text-foreground/80"}`}>
                        <span
                          className={`keep-round flex h-5 w-5 shrink-0 items-center justify-center ${
                            p.dark ? "bg-white text-foreground" : "bg-foreground text-white"
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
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
