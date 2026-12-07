import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import ContactForm from "@/components/ContactForm";
import { Arrow, btn } from "@/components/home/ui";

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

const PERIOD = 3.3; // seconds per full swing
const K = (2 * Math.PI / PERIOD) ** 2;
const MAX_ANGLE = 1.2; // rad, hard stop when thrown
const MARGIN_PX = 14; // cord must clear the text by this much before a phrase changes

const HEADLINE =
  "font-display font-semibold text-center text-balance leading-[0.96] tracking-[-0.05em] " +
  "text-[clamp(3rem,8.5vw,7.75rem)] max-w-[9ch] sm:max-w-[13ch]";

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
  const zoneRef = useRef<HTMLDivElement>(null);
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
    s.tile = small ? 56 : 68;
    // Tile hangs lower below where the headline ends for a longer visible rope
    const zoneTop = zoneRef.current ? zoneRef.current.getBoundingClientRect().top - r.top : r.height * 0.55;
    s.L = zoneTop + (small ? 48 : 64) - s.py;

    // Measure EVERY phrase (hidden copies laid out exactly like the live ones), not just the two
    // on screen. The swing is then always wide enough for the longest phrase, so a phrase that
    // swaps in behind the cord can never stick out past it.
    let need = 0;
    for (const el of Array.from(stage.querySelectorAll<HTMLElement>("[data-ghost]"))) {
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
    <section aria-labelledby="hero-title" className="relative">
        <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />
        <h1 id="hero-title" className="sr-only">
          Kola Communications: websites, SEO and AI search for growing brands
        </h1>

        <div
          ref={stageRef}
          className="relative h-[100svh] min-h-[700px] max-h-[960px] overflow-hidden select-none bg-background border-b border-foreground/[0.08]"
        >
          {/* Architectural background: fine grid, ambient indigo/violet glows, and pendulum arc geometry */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--foreground)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--foreground)/0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_85%_75%_at_50%_48%,#000_35%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,hsl(246_76%_58%/0.15)_0%,hsl(262_80%_60%/0.07)_42%,transparent_72%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-140px] right-[-80px] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,hsl(246_76%_58%/0.10)_0%,transparent_70%)] blur-2xl"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full text-foreground"
          >
            {/* Concentric pendulum swing arcs */}
            <circle cx="600" cy="-260" r="640" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
            <circle cx="600" cy="-260" r="760" fill="none" stroke="hsl(var(--kola))" strokeOpacity="0.14" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="600" cy="-260" r="880" fill="none" stroke="currentColor" strokeOpacity="0.05" strokeWidth="1" />
            {/* Center plumb axis */}
            <line x1="600" y1="0" x2="600" y2="800" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
            {/* Subtle horizontal datum line */}
            <line x1="120" y1="400" x2="1080" y2="400" stroke="currentColor" strokeOpacity="0.045" strokeWidth="1" />
            {/* Registration crosshairs */}
            <g stroke="hsl(var(--kola))" strokeOpacity="0.28" strokeWidth="1">
              <path d="M120 140 h14 M127 133 v14" />
              <path d="M1066 140 h14 M1073 133 v14" />
              <path d="M120 660 h14 M127 653 v14" />
              <path d="M1066 660 h14 M1073 653 v14" />
            </g>
          </svg>

          {/* Question (right of the cord) and answer (left of it), each clipped every frame.
              Same stack in both: headline sits right above the tile zone, like a sign on a rope. */}
          <div ref={questionRef} className="absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 flex flex-col">
              <div className="flex-1 flex items-end justify-center px-5">
                <span ref={qTextRef} className={`${HEADLINE} text-foreground/40`}>{PAIRS[qi].q}</span>
              </div>
              <div ref={zoneRef} className="h-[120px] sm:h-[140px] shrink-0" />
              <div className="h-[246px] sm:h-[226px] shrink-0" />
            </div>
          </div>
          <div
            ref={answerRef}
            className="absolute inset-0"
            aria-hidden="true"
            style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
          >
            <div className="absolute inset-0 flex flex-col">
              <div className="flex-1 flex items-end justify-center px-5">
                <span ref={aTextRef} className={`${HEADLINE} text-foreground`}>{PAIRS[ai].a}</span>
              </div>
              <div className="h-[120px] sm:h-[140px] shrink-0" />
              <div className="h-[246px] sm:h-[226px] shrink-0" />
            </div>
          </div>

          {/* Hidden copies of every phrase, used only to measure how far the cord must swing */}
          <div className="absolute inset-0 invisible pointer-events-none" aria-hidden="true">
            {PAIRS.flatMap((p) => [p.q, p.a]).map((text) => (
              <div key={text} className="absolute inset-0 flex flex-col">
                <div className="flex-1 flex items-end justify-center px-5">
                  <span data-ghost className={HEADLINE}>{text}</span>
                </div>
                <div className="h-[120px] sm:h-[140px] shrink-0" />
                <div className="h-[246px] sm:h-[226px] shrink-0" />
              </div>
            ))}
          </div>

          {/* Cord */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <line ref={cordRef} stroke="currentColor" className="text-foreground/35" strokeWidth="1.15" />
          </svg>

          {/* Tile */}
          <div
            ref={tileRef}
            aria-hidden="true"
            title="Grab and throw"
            className="absolute left-0 top-0 z-20 w-14 h-14 sm:w-[68px] sm:h-[68px] cursor-grab active:cursor-grabbing touch-none will-change-transform"
            style={{ transformOrigin: "50% 0%" }}
          >
            <span className="keep-round absolute left-1/2 -top-[5px] -translate-x-1/2 w-2 h-2 border border-foreground/45 bg-background" />
            <img
              src="/KolaFavicon.jpg"
              alt=""
              draggable={false}
              className="w-full h-full object-cover ring-1 ring-black/10 shadow-[0_22px_44px_-12px_rgba(61,51,255,0.34),0_6px_14px_rgba(0,0,0,0.12)] transition-transform duration-200 hover:scale-105"
            />
          </div>

          {/* What we do, in one line, and the two ways forward */}
          <div className="absolute inset-x-0 bottom-0 z-10 flex h-[246px] sm:h-[226px] flex-col items-center px-5 pt-1 text-center">
            <p className="max-w-[34ch] sm:max-w-[540px] text-[15.5px] leading-[1.55] text-foreground/65 sm:text-[17px]">
              WordPress, Shopify and custom-coded websites, SEO and AI search visibility, built to get you found and chosen.
            </p>
            <div className="mt-5 flex items-center gap-2.5 sm:mt-6 sm:gap-3">
              <button type="button" onClick={() => setContactOpen(true)} className={btn.primary}>
                Start your project
                <Arrow />
              </button>
              <Link to="/projects" className={`${btn.outline} bg-white/70 backdrop-blur`}>
                View our work
              </Link>
            </div>
          </div>

          {/* Minimal bottom anchor bar (no scroll button) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-[1240px] items-center justify-between px-5 md:px-10 text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/45">
            <span className="hidden md:inline">Websites · SEO · AI Search</span>
            <span
              ref={hintRef}
              aria-hidden="true"
              className="mx-auto sm:mx-0 inline-flex items-center gap-2 text-foreground/45 transition-opacity duration-500"
            >
              <span className="keep-round h-1.5 w-1.5 bg-kola/70 animate-pulse" />
              Grab &amp; throw
            </span>
            <span className="hidden md:inline">199+ Brands · 6 Markets</span>
          </div>

        </div>
      </section>
  );
};

export default memo(PendulumHero);
