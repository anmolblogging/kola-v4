import type { ReactNode } from "react";
import { Bot, Globe, Magnet, Megaphone, Palette, PenLine, Search, Smartphone, Sparkles, Target } from "lucide-react";
import { Hi, Reveal, Section, SectionHeader } from "./ui";

/* Five reasons, each with a small illustration instead of a wall of text. */

const Visual = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`r-14 relative flex h-44 md:h-48 items-center justify-center overflow-hidden bg-[#f4f4f7] ${className}`} aria-hidden="true">
    {children}
  </div>
);

const Reason = ({
  title,
  desc,
  children,
  className = "",
  delay = 0,
}: {
  title: string;
  desc: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <Reveal delay={delay} className={className}>
    <article className="r-20 flex h-full flex-col bg-white card-shadow p-2.5">
      {children}
      <div className="px-3.5 pb-4 pt-5 md:px-4">
        <h3 className="font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">{title}</h3>
        <p className="mt-2 text-[15px] leading-[23px] text-foreground/60">{desc}</p>
      </div>
    </article>
  </Reveal>
);

const Line = ({ w, className = "" }: { w: string; className?: string }) => (
  <span className={`block h-2 r-20 bg-black/[0.08] ${className}`} style={{ width: w }} />
);

const ICONS = [Globe, Search, Target, Magnet, Bot, Megaphone, PenLine, Palette, Smartphone];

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

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
      {/* 1. Search + AI */}
      <Reason
        className="md:col-span-2"
        title="Found on Google and in AI answers"
        desc="Every site is built SEO-ready, then optimised so tools like ChatGPT, Gemini and Perplexity can read it and recommend you."
      >
        <Visual className="gap-3 md:gap-5 px-4">
          <div className="r-14 w-[46%] max-w-[250px] bg-white card-shadow p-3.5">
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
            <Line w="45%" className="mt-1.5" />
          </div>
          <div className="r-14 w-[46%] max-w-[250px] kola-panel p-3.5 text-white">
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
              <Sparkles size={12} /> AI answer
            </span>
            <span className="mt-3 block h-2 r-20 bg-white/20" style={{ width: "90%" }} />
            <span className="mt-1.5 block h-2 r-20 bg-white/20" style={{ width: "70%" }} />
            <span className="r-20 mt-3 inline-flex items-center gap-1.5 bg-white px-2.5 py-1 text-[11px] font-semibold text-foreground">
              <span className="keep-round h-1.5 w-1.5 bg-kola" /> Your brand, cited
            </span>
          </div>
        </Visual>
      </Reason>

      {/* 2. One team */}
      <Reason
        delay={0.06}
        title="One team, nine services"
        desc="Website, search, ads, content and automation under one roof, so nothing gets lost between agencies."
      >
        <Visual>
          <div className="grid grid-cols-3 gap-2">
            {ICONS.map((Icon, i) =>
              i === 4 ? (
                <img key={i} src="/KolaFavicon.jpg" alt="" className="r-12 h-11 w-11 shadow-[0_8px_18px_-6px_hsl(246_76%_55%/0.6)]" />
              ) : (
                <span key={i} className="r-12 flex h-11 w-11 items-center justify-center bg-white card-shadow text-foreground/70">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
              ),
            )}
          </div>
        </Visual>
      </Reason>

      {/* 3. Reporting */}
      <Reason
        delay={0.06}
        title="Clear reports every month"
        desc="Traffic, leads and conversions in plain numbers, so you always know what your money is doing."
      >
        <Visual className="items-end pb-0">
          <div className="flex h-[78%] w-[72%] items-end gap-2.5">
            {[28, 40, 36, 55, 68, 100].map((h, i) => (
              <span
                key={i}
                className={`r-12 flex-1 ${i === 5 ? "bg-kola" : "bg-black/[0.09]"}`}
                style={{ height: `${h}%`, borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
              />
            ))}
          </div>
        </Visual>
      </Reason>

      {/* 4. One contact */}
      <Reason
        delay={0.12}
        title="One point of contact"
        desc="A dedicated account manager who knows your business. No chasing five people for one answer."
      >
        <Visual className="flex-col !items-stretch gap-2.5 px-6">
          <span className="r-14 self-start bg-white card-shadow px-3.5 py-2 text-[13px] text-foreground/75">Where are we on the launch?</span>
          <span className="r-14 self-end bg-kola px-3.5 py-2 text-[13px] font-medium text-white">On track. Review is on Thursday.</span>
        </Visual>
      </Reason>

      {/* 5. Scope + timeline */}
      <Reason
        delay={0.18}
        title="Agreed scope and timeline"
        desc="What we'll deliver, by when, and how it will be measured, all settled before work begins."
      >
        <Visual className="px-6">
          <div className="relative w-full">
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
        </Visual>
      </Reason>
    </div>
  </Section>
);

export default WhyKola;
