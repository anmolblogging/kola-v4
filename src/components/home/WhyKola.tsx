import type { ReactNode } from "react";
import { Bot, Globe, Magnet, Megaphone, Palette, PenLine, Search, Smartphone, Sparkles, Target } from "lucide-react";
import { Body, Chip, Hi, Reveal, Section, lineDark } from "./ui";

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
      <div className="flex w-full items-center justify-center gap-2.5 px-3">
        <div className="r-14 w-[48%] max-w-[230px] border border-black/[0.08] bg-white p-3.5">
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
        <div className="r-14 w-[48%] max-w-[230px] kola-panel p-3.5 text-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
            <Sparkles size={12} /> AI answer
          </span>
          <span className="r-20 mt-3 block h-2 bg-white/20" style={{ width: "90%" }} />
          <span className="r-20 mt-1.5 block h-2 bg-white/20" style={{ width: "70%" }} />
          <span className="r-20 mt-3 inline-flex items-center gap-1.5 whitespace-nowrap bg-white px-2 py-1 text-[10.5px] font-semibold text-foreground">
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
            <img key={i} src="/KolaFavicon.jpg" alt="" className="r-12 h-12 w-12" />
          ) : (
            <span key={i} className="r-12 flex h-12 w-12 items-center justify-center border border-black/[0.08] bg-white text-foreground/70">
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
      <div className="flex w-full max-w-[360px] flex-col gap-2.5 px-4">
        <span className="r-14 self-start border border-black/[0.08] bg-white px-3.5 py-2 text-[13px] text-foreground/75">Where are we on the launch?</span>
        <span className="r-14 self-end bg-kola px-3.5 py-2 text-[13px] font-medium text-white">On track. Review is on Thursday.</span>
      </div>
    ),
  },
  {
    title: "Agreed scope and timeline",
    short: "Clear scope",
    desc: "What we'll deliver, by when, and how it will be measured, all settled before work begins.",
    visual: (
      <div className="relative w-full max-w-[380px] px-6">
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

/* Dark full-width band: the heading stays put on the left while five numbered rows scroll past on the right. */
const WhyKola = () => (
  <Section id="why-kola" tone="dark">
    <div className="grid grid-cols-1 gap-12 xl:grid-cols-[0.75fr_1.7fr] xl:gap-16">
      <Reveal className="xl:sticky xl:top-32 xl:self-start">
        <Chip dark>Why Kola</Chip>
        <h2 className="mt-5 max-w-[16ch] font-display text-[clamp(2.1rem,4vw,3.1rem)] font-medium leading-[1.04] tracking-[-0.045em] text-balance">
          Built to be found. <Hi dark>Run by one team.</Hi>
        </h2>
        <Body dark className="mt-5 max-w-[34ch]">
          Five things you get with every project, whatever its size.
        </Body>
      </Reveal>

      <ol className={`border-b ${lineDark}`}>
        {REASONS.map((r, i) => (
          <li key={r.title} className={`border-t ${lineDark}`}>
            <Reveal className="grid grid-cols-1 gap-6 py-8 md:grid-cols-[3rem_minmax(0,1fr)_340px] md:items-center md:gap-7 md:py-10">
              <span className="font-display text-[15px] font-medium tabular-nums text-[#aaa4ff] md:self-start md:pt-1.5">
                {num(i)}
              </span>
              <div>
                <h3 className="font-display text-[clamp(1.5rem,2.3vw,1.9rem)] font-medium leading-[1.1] tracking-[-0.035em] text-balance">
                  {r.title}
                </h3>
                <p className="mt-3 max-w-[42ch] text-[16px] leading-[26px] text-white/65">{r.desc}</p>
              </div>
              {/* Illustration on a light media tile */}
              <div
                className="r-14 flex h-[190px] w-full items-center justify-center overflow-hidden bg-[#f4f4f7] text-foreground"
                aria-hidden="true"
              >
                {r.visual}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  </Section>
);

export default WhyKola;
