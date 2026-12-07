import { useState } from "react";
import { Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Arrow, Hi, Reveal, Section, SectionHeader, btn, line, lineDark } from "./ui";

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
    loop: false,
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
    loop: true,
  },
];

/* A straight run to launch */
const RunArt = () => (
  <div className="flex w-[78%] max-w-[300px] items-end gap-2">
    {["Brief", "Design", "Build", "Launch"].map((t, k) => (
      <div key={t} className="flex flex-1 flex-col items-center gap-2">
        <span className="text-[11.5px] font-medium text-foreground/60">{t}</span>
        <span className={`r-12 w-full ${k === 3 ? "bg-kola" : "bg-foreground/[0.1]"}`} style={{ height: `${22 + k * 20}px` }} />
      </div>
    ))}
  </div>
);

/* A loop that repeats every month */
const LoopArt = () => (
  <div className="relative h-28 w-28">
    <span className="keep-round absolute inset-0 border border-dashed border-white/30" />
    <span className="orbit-ring absolute inset-0" style={{ ["--orbit-speed" as string]: "9s" }}>
      <span className="keep-round absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-white" />
    </span>
    {["Plan", "Execute", "Report", "Improve"].map((t, k) => (
      <span
        key={t}
        className={`absolute whitespace-nowrap text-[11.5px] font-medium text-white/80 ${
          [
            "left-1/2 -top-6 -translate-x-1/2",
            "top-1/2 left-full ml-3 -translate-y-1/2",
            "left-1/2 -bottom-6 -translate-x-1/2",
            "top-1/2 right-full mr-3 -translate-y-1/2",
          ][k]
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
);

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
          title={
            <>
              A simple process, <Hi dark>with no surprises.</Hi>
            </>
          }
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
                    <h3 className="font-display text-[24px] md:text-[26px] font-medium leading-none tracking-[-0.035em]">{s.title}</h3>
                    <Icon size={20} strokeWidth={1.7} className="shrink-0 text-[#aaa4ff]" aria-hidden="true" />
                  </div>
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
          title={
            <>
              Two simple ways <Hi>to get started.</Hi>
            </>
          }
          intro="Pick the one that fits your goal. Both start with a free discovery call."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={`r-14 relative flex h-full flex-col overflow-hidden p-6 md:p-8 ${
                  p.loop ? "kola-panel text-white" : `border ${line} bg-[#f6f6f8]`
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-2 -top-6 font-display text-[150px] font-medium leading-none tracking-[-0.06em] ${
                    p.loop ? "text-white/[0.07]" : "text-foreground/[0.05]"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="relative flex flex-wrap items-center gap-x-4 gap-y-2">
                  <h3 className="font-display text-[26px] font-medium leading-none tracking-[-0.04em] md:text-[30px]">{p.name}</h3>
                  <span
                    className={`r-20 px-2.5 py-1 text-[12px] font-medium ${
                      p.loop ? "bg-white/12 text-white/85 border border-white/20" : "bg-kola-soft text-kola"
                    }`}
                  >
                    {p.tag}
                  </span>
                </div>
                <p className={`relative mt-3 max-w-[46ch] text-[15px] leading-[23px] ${p.loop ? "text-white/70" : "text-foreground/65"}`}>
                  {p.tagline}
                </p>
                <ul className="relative mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-center gap-2 text-[14px] font-medium ${p.loop ? "text-white/90" : "text-foreground/80"}`}>
                      <Check size={15} strokeWidth={2.5} className={p.loop ? "text-[#aaa4ff]" : "text-kola"} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="relative mt-auto pt-7">
                  <button type="button" onClick={() => setContactOpen(true)} className={p.loop ? btn.light : btn.primary}>
                    {p.cta}
                    <Arrow />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className={`mt-8 flex flex-col items-start gap-4 border-t ${line} pt-6 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="text-[16px] font-medium tracking-[-0.01em]">
            Not sure which one fits? <span className="text-foreground/55">Tell us your goal and we'll recommend one.</span>
          </p>
          <button type="button" onClick={() => setContactOpen(true)} className={`${btn.outline} shrink-0`}>
            Talk to us
            <Arrow />
          </button>
        </Reveal>
      </Section>
    </>
  );
};

export default ProcessPlans;
