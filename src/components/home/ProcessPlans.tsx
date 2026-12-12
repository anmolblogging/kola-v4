import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Hammer, Map, PhoneCall, Repeat, TrendingUp, type LucideIcon } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Arrow, Body, H2, Reveal, Section, btn } from "./ui";

const STEP_DURATION_MS = 4800;

const STEPS: {
  num: string;
  title: string;
  desc: string;
  output: string;
  icon: LucideIcon;
  visual: ReactNode;
}[] = [
  {
    num: "01",
    title: "Consult",
    desc: "A free discovery call about your business, your customers and your goals.",
    output: "Discovery alignment & audit",
    icon: PhoneCall,
    visual: (
      <div className="rounded-2xl border border-white/[0.1] bg-[#0A0A0A] p-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-kola-dark">
            Discovery Call
          </span>
          <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] text-white/75">
            Free · 30 min
          </span>
        </div>
        <div className="mt-4 space-y-2.5">
          {["Business & revenue goals", "Target audience & markets", "Current website & search gaps"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-kola-dark" />
              <span className="text-[13.5px] text-white/85">{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "02",
    title: "Plan",
    desc: "Scope, timeline and the numbers we'll be measured on, agreed up front.",
    output: "Fixed roadmap & KPIs",
    icon: Map,
    visual: (
      <div className="rounded-2xl border border-white/[0.1] bg-[#0A0A0A] p-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-kola-dark">
            Project Blueprint
          </span>
          <span className="rounded-full bg-kola px-2.5 py-0.5 text-[11px] font-medium text-white">
            Signed off
          </span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[
            { k: "Scope", v: "Locked" },
            { k: "Timeline", v: "Milestones" },
            { k: "Metrics", v: "Defined" },
          ].map((b) => (
            <div key={b.k} className="rounded-xl border border-white/[0.07] bg-white/[0.04] p-3 text-center">
              <span className="block font-display text-[14px] font-semibold text-white">{b.v}</span>
              <span className="mt-1 block text-[10.5px] uppercase tracking-[0.1em] text-white/45">{b.k}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5 text-[13px] text-white/75">
          <span>Dedicated point of contact</span>
          <Check size={14} className="text-kola-dark" />
        </div>
      </div>
    ),
  },
  {
    num: "03",
    title: "Build",
    desc: "Design, development and content, shared with you at every milestone.",
    output: "Milestone staging previews",
    icon: Hammer,
    visual: (
      <div className="rounded-2xl border border-white/[0.1] bg-[#0A0A0A] p-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-kola-dark">
            Production Sprint
          </span>
          <span className="text-[11px] text-white/50">Weekly reviews</span>
        </div>
        <div className="mt-4 space-y-2.5">
          {[
            { label: "UI & copy direction", done: true },
            { label: "Responsive build & speed", done: true },
            { label: "Technical SEO & QA", done: false },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5">
              <span className="text-[13.5px] text-white/85">{row.label}</span>
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full ${
                  row.done ? "bg-kola text-white" : "border border-white/25"
                }`}
              >
                {row.done && <Check size={11} strokeWidth={2.5} />}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    num: "04",
    title: "Grow",
    desc: "Launch, then monthly reporting and steady improvement of what works.",
    output: "Live launch & monthly ROI reports",
    icon: TrendingUp,
    visual: (
      <div className="rounded-2xl border border-white/[0.1] bg-[#0A0A0A] p-5">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-kola-dark">
            Post-Launch Growth
          </span>
          <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] text-white/75">
            Monthly cadence
          </span>
        </div>
        <div className="mt-4 flex h-20 items-end gap-2 px-1">
          {[32, 46, 52, 68, 82, 100].map((h, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t-md ${idx >= 4 ? "bg-kola" : "bg-white/20"}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <p className="mt-3 text-[12.5px] text-white/60">
          Plain-English traffic, leads &amp; conversion tracking every month.
        </p>
      </div>
    ),
  },
];

type PlanKey = "project" | "retainer";

const PLANS: {
  key: PlanKey;
  index: string;
  tag: string;
  name: string;
  tagline: string;
  cta: string;
  cadenceLabel: string;
  cadenceTitle: string;
  phases: { num: string; title: string; detail: string }[];
  highlights: string[];
}[] = [
  {
    key: "project",
    index: "01",
    tag: "For a clear goal",
    name: "One-Time Project",
    tagline: "A website, launch or campaign delivered end to end, with a defined scope and fixed timeline.",
    cta: "Request a proposal",
    cadenceLabel: "Linear delivery · Brief to launch",
    cadenceTitle: "Defined milestones from day one to launch.",
    phases: [
      { num: "01", title: "Scope & Alignment", detail: "Clearly defined deliverables, milestones, and fixed timeline agreed before kickoff." },
      { num: "02", title: "Design & Structure", detail: "Page architecture, copy hierarchy, and UI direction reviewed with your team." },
      { num: "03", title: "Build & Optimization", detail: "Clean development, mobile responsiveness, speed tuning, and technical SEO setup." },
      { num: "04", title: "Launch & Handover", detail: "Live deployment with regular milestone updates and full ownership of every asset." },
    ],
    highlights: ["Clearly defined scope", "Fixed timeline", "Dedicated project manager", "Regular milestone updates"],
  },
  {
    key: "retainer",
    index: "02",
    tag: "For steady growth",
    name: "Monthly Retainer",
    tagline: "A fully managed engagement covering strategy, execution and reporting, month after month.",
    cta: "Book a free call",
    cadenceLabel: "Continuous loop · Every month",
    cadenceTitle: "One embedded team compounding your growth.",
    phases: [
      { num: "01", title: "Monthly Strategy", detail: "Prioritised roadmap across web, search, ads, and content tailored to your goals." },
      { num: "02", title: "Weekly Execution", detail: "Unlimited strategy requests, campaign launches, CRO tests, and ongoing site updates." },
      { num: "03", title: "Clear Reporting", detail: "Monthly performance reports tracking traffic, qualified leads, and conversion ROI." },
      { num: "04", title: "Refine & Scale", detail: "Continuous iteration on winning channels with priority support and flexible terms." },
    ],
    highlights: ["Dedicated account manager", "Monthly performance reports", "Priority support", "Flexible engagement terms"],
  },
];

const ProcessPlans = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<PlanKey>("retainer");

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [paused, stepIdx]);

  const currentStep = STEPS[stepIdx];
  const StepIcon = currentStep.icon;
  const activePlan = PLANS.find((p) => p.key === selected) ?? PLANS[0];

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* How we work: Framer Stories-style animated progress tabs + Spotlight Stage */}
      <Section id="process" tone="dark" bleed>
        <div
          className="mx-auto w-full max-w-[1380px] px-5 md:px-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <Reveal className="mb-10 md:mb-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
            <H2 className="max-w-[18ch]">A simple process, with no surprises.</H2>
            <Body dark className="max-w-[46ch] lg:pb-2">
              Four steps from the first call to steady growth. You always know what is happening and what comes next.
            </Body>
          </Reveal>

          {/* 4-Step Animated Progress Tab Strip */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {STEPS.map((s, i) => {
              const isActive = stepIdx === i;
              return (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => setStepIdx(i)}
                  className="group text-left focus:outline-none"
                >
                  {/* Progress bar */}
                  <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/[0.14]">
                    {isActive && (
                      <motion.span
                        key={`${stepIdx}-${paused}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: paused ? 1 : 1 }}
                        transition={{ duration: paused ? 0.25 : STEP_DURATION_MS / 1000, ease: "linear" }}
                        style={{ transformOrigin: "left" }}
                        className="absolute inset-0 bg-kola-dark"
                      />
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span
                      className={`font-display text-[12px] font-semibold tabular-nums transition-colors ${
                        isActive ? "text-kola-dark" : "text-white/35 group-hover:text-white/60"
                      }`}
                    >
                      {s.num}
                    </span>
                    <span
                      className={`font-display text-[20px] font-medium tracking-[-0.025em] transition-colors md:text-[22px] ${
                        isActive ? "text-white" : "text-white/45 group-hover:text-white/75"
                      }`}
                    >
                      {s.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Step Spotlight Panel */}
          <div className="mt-8 overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#121318] p-7 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.num}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.05] text-kola-dark">
                      <StepIcon size={18} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      Step {currentStep.num} of 04
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[28px] font-medium leading-[1.1] tracking-[-0.035em] text-white md:text-[36px]">
                    {currentStep.title}
                  </h3>
                  <p className="mt-3 max-w-[42ch] text-[16px] leading-[26px] text-white/70 md:text-[17px]">
                    {currentStep.desc}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/[0.1] pt-6">
                    <span className="rounded-full border border-white/[0.14] bg-white/[0.04] px-3.5 py-1.5 text-[12.5px] font-medium text-white/85">
                      Outcome: {currentStep.output}
                    </span>
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => (i + 1) % STEPS.length)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-kola-dark transition-colors hover:text-white"
                    >
                      Next step
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div>{currentStep.visual}</div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Section>

      {/* Ways to work with us: Interactive Engagement Selector + Operational Blueprint */}
      <Section id="pricing" tone="white" bleed>
        <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
          <Reveal className="mb-10 md:mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <H2 className="max-w-[16ch]">Two simple ways to get started.</H2>
            </div>

            <div className="inline-flex w-fit rounded-full border border-black/[0.1] bg-[#F5F5F7] p-1">
              {PLANS.map((p) => {
                const isOn = selected === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelected(p.key)}
                    className={`relative rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors duration-200 ${
                      isOn ? "text-white" : "text-foreground/65 hover:text-foreground"
                    }`}
                  >
                    {isOn && (
                      <motion.span
                        layoutId="plan-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#0A0A0A]"
                      />
                    )}
                    <span className="relative z-10">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col gap-4 lg:col-span-5">
              {PLANS.map((p) => {
                const isOn = selected === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelected(p.key)}
                    aria-pressed={isOn}
                    className={`group flex flex-1 flex-col justify-between rounded-[22px] border p-6 text-left transition-all duration-300 md:p-7 ${
                      isOn
                        ? "border-kola bg-[#F7F8FC] shadow-[0_14px_34px_-18px_rgba(58,58,190,0.22)]"
                        : "border-black/[0.08] bg-white hover:border-black/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] ${
                            isOn ? "text-kola" : "text-foreground/45"
                          }`}
                        >
                          {p.index} · {p.tag}
                        </span>
                        <span
                          className={`keep-round flex h-8 w-8 items-center justify-center border transition-colors ${
                            isOn
                              ? "border-kola bg-kola text-white"
                              : "border-black/[0.1] bg-[#F7F7F8] text-foreground/50 group-hover:border-black/25"
                          }`}
                        >
                          <ArrowRight size={14} />
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-foreground md:text-[26px]">
                        {p.name}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[22px] text-foreground/65">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t border-black/[0.07] pt-4">
                      {p.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-full border border-black/[0.08] bg-white px-2.5 py-1 text-[11.5px] font-medium text-foreground/75"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#0A0A0A] p-7 text-white md:p-9">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlan.key}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col justify-between"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.12] pb-5">
                        <span className="inline-flex items-center gap-2 font-display text-[11.5px] font-semibold uppercase tracking-[0.14em] text-kola-dark">
                          {activePlan.key === "retainer" ? (
                            <Repeat size={13} aria-hidden="true" />
                          ) : (
                            <ArrowRight size={13} aria-hidden="true" />
                          )}
                          {activePlan.cadenceLabel}
                        </span>
                        <span className="font-display text-[12px] font-medium text-white/45">
                          {activePlan.name}
                        </span>
                      </div>

                      <h4 className="mt-6 font-display text-[22px] font-medium leading-[1.2] tracking-[-0.025em] text-white md:text-[26px]">
                        {activePlan.cadenceTitle}
                      </h4>

                      <ol className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {activePlan.phases.map((phase) => (
                          <li
                            key={phase.num}
                            className="rounded-2xl border border-white/[0.09] bg-white/[0.04] p-5"
                          >
                            <span className="font-display text-[11.5px] font-semibold tabular-nums tracking-[0.12em] text-kola-dark">
                              {phase.num}
                            </span>
                            <h5 className="mt-2 font-display text-[17px] font-semibold tracking-[-0.02em] text-white">
                              {phase.title}
                            </h5>
                            <p className="mt-1.5 text-[13.5px] leading-[20px] text-white/65">
                              {phase.detail}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.12] pt-6 sm:flex-row sm:items-center">
                      <p className="text-[14px] text-white/65">
                        Both start with a free discovery call.{" "}
                        <span className="text-white">No commitment required.</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className={`${btn.light} shrink-0`}
                      >
                        {activePlan.cta}
                        <Arrow />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
};

export default ProcessPlans;
