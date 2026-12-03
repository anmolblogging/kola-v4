import { useState } from "react";
import { Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Arrow, Chip, H2, Hi, Reveal, Section, SectionHeader, btn } from "./ui";

const STEPS: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: "Consult", icon: PhoneCall, desc: "A free discovery call about your business, your customers and your goals." },
  { title: "Plan", icon: Map, desc: "Scope, timeline and the numbers we'll be measured on, agreed up front." },
  { title: "Build", icon: Hammer, desc: "Design, development and content, shared with you at every milestone." },
  { title: "Grow", icon: TrendingUp, desc: "Launch, then monthly reporting and steady improvement of what works." },
];

const PLANS = [
  {
    tag: "For a clear goal",
    name: "One-Time Project",
    tagline: "A website, launch or campaign delivered end to end, with a defined scope and timeline.",
    features: ["Clearly defined scope", "Fixed timeline", "Dedicated project manager", "Regular milestone updates"],
    cta: "Request a proposal",
    dark: false,
  },
  {
    tag: "For steady growth",
    name: "Monthly Retainer",
    tagline: "A fully managed engagement covering strategy, execution and reporting, month after month.",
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
];

const ProcessPlans = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* How we work: one dark panel, four steps on a line */}
      <Section id="process">
        <Reveal>
          <div className="r-28 kola-panel px-6 py-14 md:px-12 md:py-20 text-white">
            <div className="mx-auto flex max-w-[720px] flex-col items-center text-center">
              <Chip dark>How we work</Chip>
              <H2 className="mt-5">A simple process, with no surprises.</H2>
            </div>

            <ol className="relative mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              <span className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-white/15 lg:block" aria-hidden="true" />
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li key={s.title} className="relative">
                    <span className="r-14 relative flex h-12 w-12 items-center justify-center bg-white text-foreground">
                      <Icon size={20} strokeWidth={1.9} />
                    </span>
                    <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">Step {i + 1}</p>
                    <h3 className="mt-2 font-display text-[26px] font-medium leading-none tracking-[-0.035em]">{s.title}</h3>
                    <p className="mt-3 max-w-[28ch] text-[15px] leading-[23px] text-white/65">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </Section>

      {/* Ways to work with us */}
      <Section id="pricing">
        <SectionHeader
          chip="Ways to work with us"
          title={
            <>
              Two simple ways <Hi>to get started.</Hi>
            </>
          }
          intro="Pick the one that fits your goal. Both start with a free call."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article className={`r-28 flex h-full flex-col p-2.5 ${p.dark ? "kola-panel text-white" : "bg-white card-shadow"}`}>
                {/* Illustration: a straight run to launch, or a loop that repeats every month */}
                <div
                  className={`r-20 relative flex h-48 md:h-56 items-center justify-center overflow-hidden ${p.dark ? "bg-white/[0.06]" : "bg-[#f4f4f7]"}`}
                  aria-hidden="true"
                >
                  {p.dark ? (
                    <div className="relative h-36 w-36 md:h-40 md:w-40">
                      <span className="keep-round absolute inset-0 border border-dashed border-white/30" />
                      <span className="orbit-ring absolute inset-0" style={{ ["--orbit-speed" as string]: "9s" }}>
                        <span className="keep-round absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.15)]" />
                      </span>
                      {["Plan", "Execute", "Report", "Improve"].map((t, k) => (
                        <span
                          key={t}
                          className={`r-20 absolute whitespace-nowrap bg-white/10 px-2.5 py-1 text-[11.5px] font-medium backdrop-blur ${
                            ["left-1/2 -top-3 -translate-x-1/2", "top-1/2 -right-9 -translate-y-1/2", "left-1/2 -bottom-3 -translate-x-1/2", "top-1/2 -left-9 -translate-y-1/2"][k]
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                      <span className="absolute inset-0 flex items-center justify-center text-center text-[12px] font-medium leading-tight text-white/60">
                        every
                        <br />
                        month
                      </span>
                    </div>
                  ) : (
                    <div className="flex w-[78%] items-end gap-2">
                      {["Brief", "Design", "Build", "Launch"].map((t, k) => (
                        <div key={t} className="flex flex-1 flex-col items-center gap-2">
                          <span className="text-[11.5px] font-medium text-foreground/60">{t}</span>
                          <span
                            className={`r-12 w-full ${k === 3 ? "bg-kola" : "bg-black/[0.09]"}`}
                            style={{ height: `${28 + k * 26}px` }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-4 pb-5 pt-6 md:px-6 md:pb-7 md:pt-7">
                  <span
                    className={`r-20 self-start px-3 py-1 text-[12px] font-medium ${
                      p.dark ? "bg-white/10 text-white/85" : "bg-kola-soft text-kola"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <h3 className="mt-5 font-display text-[30px] md:text-[34px] font-medium leading-none tracking-[-0.04em]">{p.name}</h3>
                  <p className={`mt-3 max-w-[42ch] text-[15px] leading-[23px] ${p.dark ? "text-white/65" : "text-foreground/60"}`}>
                    {p.tagline}
                  </p>
                  <ul className="mt-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14.5px] font-medium leading-snug">
                        <span
                          className={`keep-round mt-px flex h-5 w-5 shrink-0 items-center justify-center ${
                            p.dark ? "bg-white text-foreground" : "bg-kola text-white"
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
                    className={`${p.dark ? btn.light : btn.primary} mt-auto self-stretch sm:self-start`}
                  >
                    {p.cta}
                    <Arrow />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4 md:mt-5">
          <div className="r-20 flex flex-col items-start gap-4 bg-white card-shadow px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <p className="text-[16px] font-medium tracking-[-0.01em]">
              Not sure which one fits? <span className="text-foreground/55">Tell us your goal and we'll recommend one.</span>
            </p>
            <button type="button" onClick={() => setContactOpen(true)} className={`${btn.dark} shrink-0`}>
              Talk to us
              <Arrow />
            </button>
          </div>
        </Reveal>
      </Section>
    </>
  );
};

export default ProcessPlans;
