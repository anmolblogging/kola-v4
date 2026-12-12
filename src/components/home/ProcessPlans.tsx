import { useState } from "react";
import { Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Arrow, Reveal, Section, SectionHeader, btn, line, lineDark } from "./ui";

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
    featured: false,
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
    featured: true,
  },
];

const ProcessPlans = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* How we work: a full-width dark band, four numbered columns split by hairlines */}
      <Section id="process" tone="dark">
        <SectionHeader
          dark
          chip="How we work"
          title="A simple process, with no surprises."
          intro="Four steps from the first call to steady growth. You always know what is happening and what comes next."
        />

        <ol className={`grid grid-cols-1 border-t ${lineDark} sm:grid-cols-2 lg:grid-cols-4`}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className={`${lineDark} py-6 lg:py-7 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                  i > 1 ? "sm:border-t lg:border-t-0" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${
                  i < 3 ? "lg:pr-8" : "lg:pr-0"
                }`}
              >
                <Reveal delay={i * 0.07}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-[13px] font-medium tabular-nums text-kola-dark">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon size={18} strokeWidth={1.6} className="shrink-0 text-white/45" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[24px] md:text-[26px] font-medium leading-none tracking-[-0.035em]">{s.title}</h3>
                  <p className="mt-3.5 max-w-[30ch] text-[15px] leading-[23px] text-white/65">{s.desc}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Ways to work with us: two open columns split by a vertical hairline */}
      <Section id="pricing" tone="white">
        <SectionHeader
          chip="Ways to work with us"
          title="Two simple ways to get started."
          intro="Pick the one that fits your goal. Both start with a free discovery call."
        />

        <div className={`grid grid-cols-1 border-t ${line} md:grid-cols-2`}>
          {PLANS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.08}
              className={`h-full py-8 md:py-10 ${
                i === 0 ? `border-b ${line} md:border-b-0 md:pr-10 lg:pr-14` : "md:border-l md:pl-10 lg:pl-14"
              } ${line}`}
            >
              <article className="flex h-full flex-col">
                <span className={`text-[11.5px] font-semibold uppercase tracking-[0.12em] ${p.featured ? "text-kola" : "text-foreground/50"}`}>
                  {p.tag}
                </span>
                <h3 className="mt-4 font-display text-[28px] font-medium leading-none tracking-[-0.04em] md:text-[32px]">
                  {p.name}
                </h3>
                <p className="mt-3.5 max-w-[46ch] text-[15.5px] leading-[24px] text-foreground/65">
                  {p.tagline}
                </p>
                <ul className={`mt-7 flex flex-col border-b ${line}`}>
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-center gap-3 border-t ${line} py-3 text-[14.5px] font-medium text-foreground/85`}>
                      <Check size={15} strokeWidth={2.2} className="shrink-0 text-kola" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <button type="button" onClick={() => setContactOpen(true)} className={p.featured ? btn.primary : btn.outline}>
                    {p.cta}
                    <Arrow />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className={`mt-4 flex flex-col items-start gap-4 border-t ${line} pt-7 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="text-[16px] font-medium tracking-[-0.01em]">
            Not sure which one fits? <span className="text-foreground/55">Tell us your goal and we'll recommend one.</span>
          </p>
          <button type="button" onClick={() => setContactOpen(true)} className={`${btn.dark} shrink-0`}>
            Talk to us
            <Arrow />
          </button>
        </Reveal>
      </Section>
    </>
  );
};

export default ProcessPlans;
