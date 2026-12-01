import { useState } from "react";
import { Check, Hammer, Map, PhoneCall, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Body, Eyebrow, Reveal, Section, SectionHeader, btn, BtnChip } from "./ui";

const STEPS: { title: string; desc: string; icon: LucideIcon; points: string[] }[] = [
  {
    title: "Consult & align",
    icon: PhoneCall,
    desc: "A free discovery call about your brand, your customers and your goals, then a clear growth plan.",
    points: ["Goals and audience", "Site and search audit", "Competitor check"],
  },
  {
    title: "Plan the work",
    icon: Map,
    desc: "Scope, timeline and the numbers we'll be measured on, agreed before anything starts.",
    points: ["Scope and milestones", "Fixed timeline", "Agreed success metrics"],
  },
  {
    title: "Build & launch",
    icon: Hammer,
    desc: "Design, development and content, shared with you at every milestone so nothing is a surprise.",
    points: ["Design and development", "Content and SEO setup", "Review at each milestone"],
  },
  {
    title: "Scale & measure",
    icon: TrendingUp,
    desc: "We track every key number with clear monthly reporting and keep improving what works.",
    points: ["Monthly reporting", "Ongoing optimisation", "One point of contact"],
  },
];

const PLANS = [
  {
    tag: "Milestone based",
    name: "One-Time Project",
    tagline: "A website, launch or campaign delivered end to end, with a clearly defined scope and timeline.",
    features: ["Clearly defined scope", "Fixed timeline", "Dedicated project manager", "Regular milestone updates"],
    cta: "Request a proposal",
    dark: false,
  },
  {
    tag: "Continuous growth",
    name: "Monthly Retainer",
    tagline: "A fully managed engagement covering strategy, execution and reporting, so you can focus on your business.",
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

      {/* How we work: full-width dark band, step cards stack as you scroll */}
      <Section id="process" dark>
        <SectionHeader dark eyebrow="How we work" title="Every project starts with a clear goal and ends with a result we can point to." />

        <ol className="flex flex-col gap-6">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.title}
                className="r-20 sticky grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 md:gap-12 border border-foreground bg-[#ebebeb] p-6 sm:p-8 md:p-12 text-foreground"
                style={{ top: `${104 + i * 20}px` }}
              >
                <div className="flex flex-col">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground/55">
                    {String(i + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold leading-none tracking-[-0.045em]">
                    {s.title}
                  </h3>
                  <Body className="mt-4 max-w-[44ch]">{s.desc}</Body>
                </div>
                <div className="r-14 border border-foreground bg-[#f4f4f4] p-5 md:p-6 shadow-[6px_6px_0_0_rgba(20,20,20,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground/55">Step {i + 1}</span>
                    <span className="r-12 flex h-10 w-10 items-center justify-center bg-foreground text-[#ebebeb]">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 border-t border-foreground/15 pt-2.5 text-[15px] font-medium">
                        <span className="r-12 flex h-5 w-5 shrink-0 items-center justify-center border border-foreground">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Packages */}
      <Section id="pricing">
        <SectionHeader eyebrow="Packages" title="Two clear ways to work with us." />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={`r-20 flex h-full flex-col border border-foreground p-8 md:p-10 ${
                  p.dark ? "bg-foreground text-[#ebebeb]" : ""
                }`}
              >
                <Eyebrow dark={p.dark}>{p.tag}</Eyebrow>
                <h3 className="mt-4 font-display text-[28px] md:text-[32px] font-extrabold leading-none tracking-[-0.045em]">
                  {p.name}
                </h3>
                <Body dark={p.dark} className="mt-4 max-w-[42ch]">
                  {p.tagline}
                </Body>
                <div className={`my-8 h-px ${p.dark ? "bg-white/15" : "bg-foreground/20"}`} />
                <Eyebrow dark={p.dark}>Key deliverables</Eyebrow>
                <ul className="mt-5 mb-10 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[16px] font-semibold">
                      <span className={`keep-round h-1.5 w-1.5 shrink-0 ${p.dark ? "bg-[#ebebeb]" : "bg-foreground"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className={`${p.dark ? btn.light : btn.outline} mt-auto self-start`}
                >
                  {p.cta}
                  <BtnChip on={p.dark ? "light" : "outline"} />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
};

export default ProcessPlans;
