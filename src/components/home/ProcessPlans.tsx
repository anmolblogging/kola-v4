import { useState } from "react";
import { Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Arrow, Chip, H2, Hi, Reveal, Section, SectionHeader, Tray, btn } from "./ui";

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

      {/* Packages */}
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

        <Tray className="mx-auto max-w-[980px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
            {PLANS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article
                  className={`r-20 flex h-full flex-col p-7 md:p-9 ${p.dark ? "kola-panel text-white" : "bg-white card-shadow"}`}
                >
                  <span
                    className={`r-20 self-start px-3 py-1 text-[12px] font-medium ${
                      p.dark ? "bg-white/10 text-white/85" : "bg-kola-soft text-kola"
                    }`}
                  >
                    {p.tag}
                  </span>
                  <h3 className="mt-6 font-display text-[30px] font-medium leading-none tracking-[-0.04em]">{p.name}</h3>
                  <p className={`mt-3 max-w-[40ch] text-[15px] leading-[23px] ${p.dark ? "text-white/65" : "text-foreground/60"}`}>
                    {p.tagline}
                  </p>
                  <ul className={`mt-7 mb-9 space-y-3 border-t pt-7 ${p.dark ? "border-white/10" : "border-black/[0.06]"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-[15px] font-medium">
                        <span
                          className={`keep-round flex h-5 w-5 shrink-0 items-center justify-center ${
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
                </article>
              </Reveal>
            ))}
          </div>
        </Tray>
      </Section>
    </>
  );
};

export default ProcessPlans;
