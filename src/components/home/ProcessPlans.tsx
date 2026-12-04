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
        />

        <ol className={`grid grid-cols-1 border-t ${lineDark} sm:grid-cols-2 lg:grid-cols-4`}>
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className={`${lineDark} py-8 lg:py-10 ${i > 0 ? "border-t sm:border-t-0" : ""} ${
                  i > 1 ? "sm:border-t lg:border-t-0" : ""
                } ${i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8"} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${
                  i < 3 ? "lg:pr-8" : "lg:pr-0"
                }`}
              >
                <Reveal delay={i * 0.07}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[15px] font-medium tabular-nums text-white/50">0{i + 1}</span>
                    <Icon size={22} strokeWidth={1.7} className="text-[#aaa4ff]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-10 font-display text-[30px] font-medium leading-none tracking-[-0.04em] lg:mt-16">{s.title}</h3>
                  <p className="mt-4 max-w-[30ch] text-[15.5px] leading-[24px] text-white/65">{s.desc}</p>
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
          intro="Pick the one that fits your goal. Both start with a free call."
        />

        <div className={`grid grid-cols-1 border-t ${line} md:grid-cols-2`}>
          {PLANS.map((p, i) => (
            <article
              key={p.name}
              className={`${line} py-10 md:py-12 ${i === 0 ? "md:pr-10 lg:pr-16" : "border-t md:border-l md:border-t-0 md:pl-10 lg:pl-16"}`}
            >
              <Reveal delay={i * 0.08} className="flex h-full flex-col">
                <div
                  className={`r-14 flex h-44 items-center justify-center overflow-hidden ${p.loop ? "kola-panel" : "bg-[#f1f1f5]"}`}
                  aria-hidden="true"
                >
                  {p.loop ? <LoopArt /> : <RunArt />}
                </div>

                <span className="r-20 mt-8 self-start border border-foreground/15 px-2.5 py-1 text-[12.5px] leading-none text-foreground/70">
                  {p.tag}
                </span>
                <h3 className="mt-5 font-display text-[30px] font-medium leading-none tracking-[-0.04em] md:text-[36px]">{p.name}</h3>
                <p className="mt-4 max-w-[42ch] text-[16px] leading-[25px] text-foreground/65">{p.tagline}</p>

                <ul className={`mt-8 mb-9 border-t ${line}`}>
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-center gap-3 border-b ${line} py-3.5 text-[15px] font-medium leading-snug`}>
                      <Check size={17} strokeWidth={2.4} className="shrink-0 text-kola" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className={`${i === 0 ? btn.primary : btn.dark} mt-auto self-stretch sm:self-start`}
                >
                  {p.cta}
                  <Arrow />
                </button>
              </Reveal>
            </article>
          ))}
        </div>

        <Reveal className={`flex flex-col items-start gap-5 border-t ${line} pt-8 sm:flex-row sm:items-center sm:justify-between`}>
          <p className="text-[17px] font-medium tracking-[-0.01em]">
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
