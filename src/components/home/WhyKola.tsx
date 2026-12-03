import type { ReactNode } from "react";
import { Bot, Globe, Magnet, Megaphone, Palette, PenLine, Search, Smartphone, Sparkles, Target } from "lucide-react";
import { Hi, Section, SectionHeader } from "./ui";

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

const WhyKola = () => (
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

    {/* Each reason is a wide card: words on one side, a picture on the other.
        Cards stay in place as you scroll and the next one slides over. */}
    <ol className="flex flex-col gap-4 md:gap-5">
      {REASONS.map((r, i) => (
        <li
          key={r.title}
          className="r-28 sticky grid grid-cols-1 gap-2.5 bg-white p-2.5 shadow-[0_-12px_30px_-18px_rgba(16,16,24,0.25),0_1px_2px_rgba(16,16,24,0.05)] md:grid-cols-2"
          style={{ top: `${104 + i * 14}px` }}
        >
          <div className={`flex flex-col justify-between gap-8 p-5 md:p-9 ${i % 2 === 1 ? "md:order-2" : ""}`}>
            <span className="flex items-center gap-3 text-[13px] font-medium text-foreground/50">
              <span className="r-12 flex h-9 min-w-9 items-center justify-center bg-kola px-2 font-display text-[15px] font-medium tabular-nums text-white">
                {num(i)}
              </span>
              of {num(REASONS.length - 1)}
            </span>
            <div>
              <h3 className="font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.04em] text-balance">
                {r.title}
              </h3>
              <p className="mt-3 max-w-[44ch] text-[16px] leading-[26px] text-foreground/60">{r.desc}</p>
            </div>
          </div>
          <div
            className="r-20 flex h-52 items-center justify-center overflow-hidden bg-[#f4f4f7] md:h-[300px]"
            aria-hidden="true"
          >
            {r.visual}
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

export default WhyKola;
