import { Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import ContactForm from "@/components/ContactForm";
import SectionLabel from "@/components/SectionLabel";

/* ---------------- DATA ---------------- */
const STEPS = [
  { n: "01", title: "Consult", desc: "Book a free discovery call and tell us about your business and goals." },
  { n: "02", title: "Strategise", desc: "We put together a plan built around your objectives, with clear deliverables." },
  { n: "03", title: "Grow", desc: "We build, launch and improve, reporting on visibility, leads and revenue." },
];

const PLANS = [
  {
    name: "Monthly Retainer",
    tagline: "A fully managed monthly engagement covering strategy, execution and reporting.",
    bestFor: "Best for brands that want ongoing growth",
    features: [
      "Dedicated account manager",
      "Monthly performance reports",
      "Unlimited strategy requests",
      "Priority support",
      "Flexible engagement terms",
    ],
    cta: "Book a free call",
    dark: false,
  },
  {
    name: "One-Time Project",
    tagline: "A website, launch or campaign delivered end to end, with a defined scope.",
    bestFor: "Best for a clear goal and timeline",
    features: [
      "Clearly defined scope",
      "Fixed timeline",
      "Dedicated project manager",
      "Regular milestone updates",
    ],
    cta: "Request a proposal",
    dark: true,
  },
];

/* ---------------- COMPONENT ---------------- */
const PricingSection = () => {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section id="pricing" className="py-16 md:py-24 section-container">
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Header */}
        <SectionLabel n="04">How we work</SectionLabel>
        <h2 className="text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.05] tracking-[-0.02em] max-w-[760px] mb-10 md:mb-14">
          <span className="text-muted-foreground font-medium">Two simple ways to work with us. </span>
          <span className="text-foreground font-semibold">Real results, no surprises.</span>
        </h2>

        {/* How it works */}
        <ol className="grid grid-cols-1 md:grid-cols-3 border-y border-border mb-10 md:mb-14">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className={`py-6 md:py-8 md:px-8 ${i > 0 ? "border-t md:border-t-0 md:border-l border-border" : "md:pl-0"}`}
            >
              <span className="block font-mono text-xs text-muted-foreground mb-3">{s.n}</span>
              <h3 className="text-lg font-semibold mb-1.5">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[34ch]">{s.desc}</p>
            </li>
          ))}
        </ol>

        {/* Plans */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={`flex flex-col border p-6 sm:p-8 md:p-10 ${
                p.dark ? "bg-foreground text-white border-foreground" : "bg-white text-foreground border-border"
              }`}
            >
              <p className={`text-[11px] font-medium tracking-[0.12em] uppercase mb-4 ${p.dark ? "text-white/55" : "text-muted-foreground"}`}>
                {p.bestFor}
              </p>
              <h3 className="text-2xl md:text-[28px] font-semibold tracking-[-0.01em] mb-3">{p.name}</h3>
              <p className={`text-[15px] leading-relaxed mb-8 max-w-[46ch] ${p.dark ? "text-white/70" : "text-muted-foreground"}`}>
                {p.tagline}
              </p>

              <ul className={`space-y-3 border-t pt-6 mb-8 ${p.dark ? "border-white/15" : "border-border"}`}>
                {p.features.map((f) => (
                  <li key={f} className={`flex items-center gap-3 text-sm ${p.dark ? "text-white/90" : "text-foreground/85"}`}>
                    <Check size={16} className="shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className={`mt-auto group inline-flex items-center justify-center sm:justify-start gap-2 self-stretch sm:self-start px-6 py-3.5 text-sm font-medium transition-colors ${
                  p.dark ? "bg-white text-foreground hover:bg-white/85" : "bg-foreground text-white hover:bg-foreground/85"
                }`}
              >
                {p.cta}
                <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
