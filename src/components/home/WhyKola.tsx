import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Bot, Globe, Magnet, Megaphone, Palette, PenLine, Plus, Search, Smartphone, Sparkles, Target } from "lucide-react";
import { Hi, Reveal, Section, SectionHeader } from "./ui";

/* Five reasons as expanding panels: one is open at a time, the rest wait as slim strips.
   Hover or tap a strip to open it. On phones they stack and open in place. */

const Line = ({ w, className = "" }: { w: string; className?: string }) => (
  <span className={`r-20 block h-2 bg-black/[0.08] ${className}`} style={{ width: w }} />
);

const ICONS = [Globe, Search, Target, Magnet, Bot, Megaphone, PenLine, Palette, Smartphone];

const REASONS: { title: string; short: string; desc: string; visual: ReactNode }[] = [
  {
    title: "Found on Google and in AI answers",
    short: "Found on Google & AI",
    desc: "Every site is built SEO-ready, then optimised so tools like ChatGPT, Gemini and Perplexity can read it and recommend you.",
    visual: (
      <div className="flex w-full items-center justify-center gap-3 px-4">
        <div className="r-14 w-[46%] max-w-[230px] bg-white card-shadow p-3.5">
          <div className="r-20 flex items-center gap-2 border border-black/[0.08] px-3 py-1.5">
            <Search size={13} className="text-foreground/40" />
            <Line w="60%" />
          </div>
          <div className="r-12 mt-3 bg-kola-soft p-2.5">
            <span className="block text-[11px] font-semibold text-kola">Your website</span>
            <Line w="85%" className="mt-2 !bg-[hsl(246_76%_55%/0.25)]" />
            <Line w="55%" className="mt-1.5 !bg-[hsl(246_76%_55%/0.25)]" />
          </div>
          <Line w="70%" className="mt-3" />
        </div>
        <div className="r-14 w-[46%] max-w-[230px] kola-panel p-3.5 text-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
            <Sparkles size={12} /> AI answer
          </span>
          <span className="r-20 mt-3 block h-2 bg-white/20" style={{ width: "90%" }} />
          <span className="r-20 mt-1.5 block h-2 bg-white/20" style={{ width: "70%" }} />
          <span className="r-20 mt-3 inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground">
            <span className="keep-round h-1.5 w-1.5 bg-kola" /> Your brand, cited
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "One team, nine services",
    short: "One team",
    desc: "Website, search, ads, content and automation under one roof, so nothing gets lost between agencies.",
    visual: (
      <div className="grid grid-cols-3 gap-2">
        {ICONS.map((Icon, i) =>
          i === 4 ? (
            <img key={i} src="/KolaFavicon.jpg" alt="" className="r-12 h-12 w-12 shadow-[0_8px_18px_-6px_hsl(246_76%_55%/0.6)]" />
          ) : (
            <span key={i} className="r-12 flex h-12 w-12 items-center justify-center bg-white card-shadow text-foreground/70">
              <Icon size={19} strokeWidth={1.8} />
            </span>
          ),
        )}
      </div>
    ),
  },
  {
    title: "Clear reports every month",
    short: "Monthly reports",
    desc: "Traffic, leads and conversions in plain numbers, so you always know what your money is doing.",
    visual: (
      <div className="flex h-[70%] w-[60%] max-w-[300px] items-end gap-2.5 self-end">
        {[28, 40, 36, 55, 68, 100].map((h, i) => (
          <span
            key={i}
            className={`flex-1 ${i === 5 ? "bg-kola" : "bg-black/[0.09]"}`}
            style={{ height: `${h}%`, borderRadius: "10px 10px 0 0" }}
          />
        ))}
      </div>
    ),
  },
  {
    title: "One point of contact",
    short: "One contact",
    desc: "A dedicated account manager who knows your business. No chasing five people for one answer.",
    visual: (
      <div className="flex w-full max-w-[360px] flex-col gap-2.5 px-6">
        <span className="r-14 self-start bg-white card-shadow px-3.5 py-2 text-[13px] text-foreground/75">Where are we on the launch?</span>
        <span className="r-14 self-end bg-kola px-3.5 py-2 text-[13px] font-medium text-white">On track. Review is on Thursday.</span>
      </div>
    ),
  },
  {
    title: "Agreed scope and timeline",
    short: "Clear scope",
    desc: "What we'll deliver, by when, and how it will be measured, all settled before work begins.",
    visual: (
      <div className="relative w-full max-w-[380px] px-8">
        <div className="relative">
          <span className="absolute left-0 right-0 top-[9px] h-0.5 bg-black/[0.1]" />
          <span className="absolute left-0 top-[9px] h-0.5 w-2/3 bg-kola" />
          <ol className="relative flex justify-between">
            {["Plan", "Design", "Build", "Launch"].map((m, i) => (
              <li key={m} className="flex flex-col items-center gap-2.5">
                <span className={`keep-round h-5 w-5 border-2 ${i < 3 ? "border-kola bg-kola" : "border-black/20 bg-white"}`} />
                <span className="text-[12px] font-medium text-foreground/65">{m}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    ),
  },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

const WhyKola = () => {
  const [active, setActive] = useState(0);

  return (
    <Section id="why-kola">
      <SectionHeader
        chip="Why Kola"
        title={
          <>
            Built to be found. <Hi>Run by one team.</Hi>
          </>
        }
        intro="Five things you get with every project, whatever its size."
      />

      {/* Desktop: a row of panels, the open one is wide */}
      <Reveal className="hidden lg:block">
        <div className="flex h-[440px] gap-3">
          {REASONS.map((r, i) => {
            const on = i === active;
            return (
              <button
                key={r.title}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={on}
                className={`r-28 relative overflow-hidden text-left transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                  on ? "bg-white card-shadow" : "bg-black/[0.045] hover:bg-black/[0.07]"
                }`}
                style={{ flexGrow: on ? 6 : 1, flexBasis: 0, minWidth: 0 }}
              >
                {on ? (
                  <motion.div
                    key="open"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.18 }}
                    className="flex h-full w-full flex-col p-2.5"
                  >
                    <div className="r-20 flex flex-1 items-center justify-center overflow-hidden bg-[#f4f4f7]" aria-hidden="true">
                      {r.visual}
                    </div>
                    <div className="flex items-end justify-between gap-6 px-4 pb-4 pt-5">
                      <div className="min-w-0">
                        <h3 className="font-display text-[26px] font-medium leading-tight tracking-[-0.035em]">{r.title}</h3>
                        <p className="mt-2 max-w-[52ch] text-[15px] leading-[23px] text-foreground/60">{r.desc}</p>
                      </div>
                      <span className="font-display text-[44px] font-medium leading-none tracking-[-0.05em] text-kola">{num(i)}</span>
                    </div>
                  </motion.div>
                ) : (
                  <span className="flex h-full w-full flex-col items-center justify-between py-6">
                    <span className="font-display text-[17px] font-medium text-foreground/45">{num(i)}</span>
                    <span
                      className="whitespace-nowrap font-display text-[19px] font-medium tracking-[-0.02em] text-foreground/75"
                      style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                    >
                      {r.short}
                    </span>
                    <span className="keep-round flex h-9 w-9 items-center justify-center bg-white text-foreground card-shadow">
                      <Plus size={16} />
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Phone and tablet: stacked, tap to open */}
      <ul className="flex flex-col gap-2.5 lg:hidden">
        {REASONS.map((r, i) => {
          const on = i === active;
          return (
            <li key={r.title} className={`r-20 overflow-hidden transition-colors duration-300 ${on ? "bg-white card-shadow" : "bg-black/[0.045]"}`}>
              <button
                type="button"
                onClick={() => setActive(on ? -1 : i)}
                aria-expanded={on}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span className={`font-display text-[15px] font-medium tabular-nums ${on ? "text-kola" : "text-foreground/45"}`}>{num(i)}</span>
                <span className="flex-1 font-display text-[18px] font-medium leading-snug tracking-[-0.02em]">{r.title}</span>
                <span
                  className={`keep-round flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ${
                    on ? "rotate-45 bg-kola text-white" : "bg-white text-foreground"
                  }`}
                >
                  <Plus size={15} />
                </span>
              </button>
              <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="px-2.5 pb-2.5">
                    <div className="r-14 flex h-44 items-center justify-center overflow-hidden bg-[#f4f4f7]" aria-hidden="true">
                      {r.visual}
                    </div>
                    <p className="px-2.5 pb-3 pt-4 text-[15px] leading-[23px] text-foreground/65">{r.desc}</p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};

export default WhyKola;
