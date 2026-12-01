import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import ContactForm from "@/components/ContactForm";

/*
 * Pendulum hero.
 * The Kola tile hangs on a cord from a pivot above the hero and swings.
 * The cord is a wipe line: left of it shows the dark "answer" layer, right of
 * it the light "question" layer. Each time a layer is fully hidden behind the
 * swing, it moves on to the next phrase. Visitors can grab the tile and throw it.
 * Everything per frame is written straight to the DOM (no React re-renders).
 */

const PAIRS = [
  { q: "Need a website?", a: "We'll build it." },
  { q: "Lost on Google?", a: "We'll get you found." },
  { q: "Invisible to AI search?", a: "We'll get you cited." },
  { q: "Store not selling?", a: "We'll fix that." },
  { q: "No time for marketing?", a: "We've got it." },
];

const EYEBROW = "199+ brands scaled across 6 markets";
const PERIOD = 3.3; // seconds per full swing
const K = (2 * Math.PI / PERIOD) ** 2;
const MAX_ANGLE = 1.2; // rad, hard stop when thrown
const MARGIN_PX = 14; // cord must clear the text by this much before a phrase changes

const HEADLINE =
  "font-display font-semibold text-center text-balance leading-[0.98] tracking-[-0.045em] " +
  "text-[clamp(2.4rem,9vw,7rem)] max-w-[8ch] sm:max-w-[13ch]";

type Sim = {
  theta: number;
  omega: number;
  target: number;
  need: number;
  W: number;
  H: number;
  px: number;
  py: number;
  L: number;
  tile: number;
  dragging: boolean;
  started: boolean;
  samples: { t: number; theta: number }[];
  qi: number;
  ai: number;
};

const PendulumHero = () => {
  const [contactOpen, setContactOpen] = useState(false);
  const [qi, setQi] = useState(0);
  const [ai, setAi] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const answerRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  const qTextRef = useRef<HTMLSpanElement>(null);
  const aTextRef = useRef<HTMLSpanElement>(null);
  const cordRef = useRef<SVGLineElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  const sim = useRef<Sim>({
    theta: -0.5, omega: 0, target: 0.5, need: 0.45,
    W: 0, H: 0, px: 0, py: 0, L: 0, tile: 80,
    dragging: false, started: false, samples: [], qi: 0, ai: 0,
  });

  /* Geometry + how far the cord must swing to clear both phrases */
  const measure = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const s = sim.current;
    const r = stage.getBoundingClientRect();
    const small = r.width < 640;
    s.W = r.width;
    s.H = r.height;
    s.px = r.width / 2;
    s.py = -(small ? 4 : 1.3) * r.height;
    s.tile = small ? 64 : 84;
    s.L = r.height * (small ? 0.74 : 0.76) - s.py;

    let need = 0;
    for (const el of [qTextRef.current, aTextRef.current]) {
      if (!el) continue;
      // Measure the actual line boxes, not the (wider) element box
      const range = document.createRange();
      range.selectNodeContents(el);
      for (const b of Array.from(range.getClientRects())) {
        const xs = [b.left - r.left - MARGIN_PX, b.right - r.left + MARGIN_PX];
        const ys = [b.top - r.top, b.bottom - r.top];
        for (const x of xs) for (const y of ys) {
          need = Math.max(need, Math.abs(Math.atan2(x - s.px, y - s.py)));
        }
      }
    }
    s.need = need;
    s.target = Math.min(need * 1.1, MAX_ANGLE - 0.05);
  };

  const render = () => {
    const s = sim.current;
    const t = s.theta;
    const tan = Math.tan(t);
    const x0 = s.px + (0 - s.py) * tan;
    const x1 = s.px + (s.H - s.py) * tan;
    if (answerRef.current) {
      answerRef.current.style.clipPath =
        `polygon(-4px 0px, ${x0.toFixed(1)}px 0px, ${x1.toFixed(1)}px ${s.H}px, -4px ${s.H}px)`;
    }
    if (questionRef.current) {
      const R = s.W + 4;
      questionRef.current.style.clipPath =
        `polygon(${x0.toFixed(1)}px 0px, ${R}px 0px, ${R}px ${s.H}px, ${x1.toFixed(1)}px ${s.H}px)`;
    }
    const tx = s.px + s.L * Math.sin(t);
    const ty = s.py + s.L * Math.cos(t);
    if (cordRef.current) {
      cordRef.current.setAttribute("x1", s.px.toFixed(1));
      cordRef.current.setAttribute("y1", s.py.toFixed(1));
      cordRef.current.setAttribute("x2", tx.toFixed(1));
      cordRef.current.setAttribute("y2", ty.toFixed(1));
    }
    if (tileRef.current) {
      tileRef.current.style.transform =
        `translate(${(tx - s.tile / 2).toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${(-t).toFixed(4)}rad)`;
    }
  };

  /* Swap whichever phrase is fully hidden behind the swing */
  const maybeSwap = () => {
    const s = sim.current;
    if (s.theta > s.need && s.ai === s.qi) {
      s.qi = (s.qi + 1) % PAIRS.length; // answer covers all: queue the next question
      setQi(s.qi);
    } else if (s.theta < -s.need && s.ai !== s.qi) {
      s.ai = s.qi; // question covers all: line up its answer
      setAi(s.ai);
    }
  };

  // Re-measure when a phrase changes (widths differ)
  useLayoutEffect(() => {
    measure();
    render();
  }, [qi, ai]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const s = sim.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    measure();
    s.theta = -s.target; // start at the left: the question is fully visible
    render();
    // Text widths change once the web font loads
    document.fonts?.ready.then(() => {
      const wasAtStart = !s.started && !s.dragging;
      measure();
      if (wasAtStart) s.theta = -s.target;
      render();
    });

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const physics = (dt: number) => {
      if (s.dragging || !(s.started || reduceMotion)) return;
      let acc = -K * Math.sin(s.theta) - (reduceMotion ? 1.6 : 0.06) * s.omega;
      if (!reduceMotion) {
        // Pump energy toward the target swing (also brakes after a hard throw).
        // The push scales with the swing size, so small swings stay small.
        const E = 0.5 * s.omega * s.omega + K * (1 - Math.cos(s.theta));
        const Et = K * (1 - Math.cos(s.target));
        const err = Math.max(-3, Math.min(1, (Et - E) / Math.max(Et, 1e-6)));
        acc += 0.35 * err * K * s.target * (s.omega >= 0 ? 1 : -1);
      }
      s.omega += acc * dt;
      s.theta += s.omega * dt;
      if (Math.abs(s.theta) > MAX_ANGLE) {
        s.theta = Math.sign(s.theta) * MAX_ANGLE;
        s.omega *= -0.35;
      }
    };

    const step = (now: number) => {
      // Real time, in small fixed steps: same speed at any frame rate
      const elapsed = Math.min((now - last) / 1000, 0.25);
      last = now;
      const n = Math.max(1, Math.ceil(elapsed * 120));
      for (let i = 0; i < n; i++) {
        physics(elapsed / n);
        maybeSwap();
      }
      maybeSwap();
      render();
      raf = visible && !document.hidden ? requestAnimationFrame(step) : 0;
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const startTimer = window.setTimeout(() => { s.started = true; }, 900);
    start();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(stage);
    const onVis = () => { if (!document.hidden) start(); };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => { measure(); render(); });
    ro.observe(stage);

    /* Grab and throw */
    const tile = tileRef.current!;
    const angleAt = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const a = Math.atan2(e.clientX - r.left - s.px, e.clientY - r.top - s.py);
      return Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));
    };
    const onDown = (e: PointerEvent) => {
      e.preventDefault();
      try { tile.setPointerCapture(e.pointerId); } catch { /* not capturable: window listeners below still end the drag */ }
      s.dragging = true;
      s.started = true;
      s.samples = [{ t: performance.now(), theta: s.theta }];
      hintRef.current?.classList.add("opacity-0");
      start();
    };
    const onMove = (e: PointerEvent) => {
      if (!s.dragging) return;
      s.theta = angleAt(e);
      s.omega = 0;
      s.samples.push({ t: performance.now(), theta: s.theta });
      if (s.samples.length > 6) s.samples.shift();
    };
    const onUp = () => {
      if (!s.dragging) return;
      s.dragging = false;
      const a = s.samples[0];
      const b = s.samples[s.samples.length - 1];
      const dt = (b.t - a.t) / 1000;
      s.omega = dt > 0.005 ? Math.max(-9, Math.min(9, (b.theta - a.theta) / dt)) : 0;
    };
    tile.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(startTimer);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      tile.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      <section aria-labelledby="hero-title" className="relative">
        <h1 id="hero-title" className="sr-only">
          Kola Communications: websites, SEO and AI search for growing brands
        </h1>

        <div
          ref={stageRef}
          aria-hidden="true"
          className="relative h-[min(88svh,860px)] min-h-[560px] overflow-hidden select-none border-b border-black/10 bg-background"
        >
          {/* Question text (right of the cord), clipped every frame */}
          <div ref={questionRef} className="absolute inset-0">
            <div className="absolute inset-x-0 top-[32%] sm:top-[30%] flex flex-col items-center px-6">
              <span className="mb-5 md:mb-7 whitespace-nowrap text-[10px] sm:text-[11px] md:text-xs font-medium tracking-[0.14em] uppercase text-muted-foreground">
                {EYEBROW}
              </span>
              <span ref={qTextRef} className={`${HEADLINE} text-muted-foreground`}>{PAIRS[qi].q}</span>
            </div>
          </div>

          {/* Answer text (left of the cord), clipped every frame */}
          <div
            ref={answerRef}
            className="absolute inset-0"
            style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
          >
            <div className="absolute inset-x-0 top-[32%] sm:top-[30%] flex flex-col items-center px-6">
              <span className="mb-5 md:mb-7 whitespace-nowrap text-[10px] sm:text-[11px] md:text-xs font-medium tracking-[0.14em] uppercase text-muted-foreground">
                {EYEBROW}
              </span>
              <span ref={aTextRef} className={`${HEADLINE} text-foreground`}>{PAIRS[ai].a}</span>
            </div>
          </div>

          {/* Cord */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <line ref={cordRef} stroke="#1c1c1c" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
          </svg>

          {/* Tile */}
          <div
            ref={tileRef}
            className="absolute left-0 top-0 w-16 h-16 sm:w-[84px] sm:h-[84px] cursor-grab active:cursor-grabbing touch-none will-change-transform"
            style={{ transformOrigin: "50% 0%" }}
          >
            <span className="keep-round absolute left-1/2 -top-1.5 -translate-x-1/2 w-2.5 h-2.5 border-2 border-black/40 bg-transparent" />
            <img
              src="/KolaFavicon.jpg"
              alt=""
              draggable={false}
              className="w-full h-full object-cover ring-1 ring-white/25 shadow-[0_22px_40px_-8px_rgba(10,8,60,0.55),0_6px_14px_rgba(0,0,0,0.25)]"
            />
            <span className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.28)_0%,rgba(255,255,255,0)_45%)] pointer-events-none" />
          </div>

          <span
            ref={hintRef}
            className="absolute left-1/2 bottom-4 -translate-x-1/2 text-[11px] tracking-[0.14em] uppercase text-[#8b8aa3] transition-opacity duration-500"
          >
            Grab the tile &amp; throw it
          </span>
        </div>

        {/* Sub-headline + CTAs */}
        <div className="section-container max-w-[1400px] mx-auto px-4 md:px-8 lg:px-10 pt-8 md:pt-10 pb-10 md:pb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-10">
          <p className="text-base md:text-lg text-muted-foreground max-w-[560px] leading-[1.6]">
            From WordPress and Shopify to custom-coded websites, SEO and AI discovery (AEO), we build digital experiences that get you found and get you chosen.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="group inline-flex items-center justify-center gap-3 px-6 md:px-7 py-3.5 md:py-4 text-sm font-medium text-white bg-black hover:bg-black/85 transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 md:py-4 border border-black/15 text-sm font-medium text-black hover:border-black/40 transition-colors"
            >
              <span>View Projects</span>
              <ArrowRight size={14} className="text-black/50" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default memo(PendulumHero);
