import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Bot, Globe, Magnet, Megaphone, Palette, PenLine, Search, Smartphone, Sparkles, Target } from "lucide-react";
import { Chip, Container, Hi, lineDark } from "./ui";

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

/* Dark full-width band: locks on desktop while scrolling horizontally through the 5 boxes, then unlocks. */
const WhyKola = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [maxX, setMaxX] = useState(0);

  useEffect(() => {
    const update = () => {
      const vp = viewportRef.current;
      const tr = trackRef.current;
      if (!vp || !tr || window.innerWidth < 1024) {
        setMaxX(0);
        return;
      }
      setMaxX(Math.max(0, tr.scrollWidth - vp.clientWidth));
    };
    update();
    const ro = new ResizeObserver(update);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxX]);

  return (
    <section
      id="why-kola"
      ref={sectionRef}
      data-tone="dark"
      className="relative kola-panel text-white py-[52px] lg:py-0 lg:h-[270vh]"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:pt-14 lg:overflow-hidden">
        <Container className="w-full">
          <div>
            <Chip dark>Why Kola</Chip>
            <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-medium leading-[1.05] tracking-[-0.045em] text-balance">
              Built to be found. <Hi dark>Run by one team.</Hi>
            </h2>
          </div>

          {/* Below heading: 5 boxes side by side */}
          <div
            ref={viewportRef}
            className="mt-8 lg:mt-10 min-w-0 overflow-x-auto no-scrollbar lg:overflow-hidden"
          >
            <motion.ol
              ref={trackRef}
              style={{ x }}
              className="flex w-max gap-5 md:gap-6 will-change-transform pb-2 lg:pb-0"
            >
              {REASONS.map((r, i) => (
                <li
                  key={r.title}
                  className={`r-14 flex w-[300px] sm:w-[340px] lg:w-[365px] shrink-0 flex-col justify-between border ${lineDark} bg-white/[0.04] p-5 md:p-6`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-display text-[13px] font-medium tabular-nums text-[#aaa4ff]">
                        {num(i)}
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-white/40">
                        {r.short}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-display text-[20px] md:text-[22px] font-medium leading-[1.15] tracking-[-0.03em] text-white">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[21px] text-white/65">{r.desc}</p>
                  </div>

                  {/* Illustration on a light media tile */}
                  <div
                    className="r-12 mt-5 flex h-[165px] w-full items-center justify-center overflow-hidden bg-[#f4f4f7] text-foreground"
                    aria-hidden="true"
                  >
                    {r.visual}
                  </div>
                </li>
              ))}
            </motion.ol>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default WhyKola;
