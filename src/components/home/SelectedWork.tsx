import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Zap } from "lucide-react";
import {
  FEATURED_SLUGS,
  WP_API_BASE,
  normalize,
  type NormalizedProject,
  type WPProject,
} from "@/components/ProjectsSection";
import { H2, Reveal, Section } from "./ui";

interface FeaturedAcf {
  tagline?: string;
  industry?: string;
  location?: string;
  platform?: string;
  deliverables?: string;
}

type FeaturedProject = NormalizedProject & {
  industry: string;
  location: string;
  platform: string;
  deliverableCount: number;
};

type RawFeaturedProject = WPProject & { acf?: WPProject["acf"] & FeaturedAcf };

const shortPlatform = (raw?: string): string => {
  if (!raw) return "Custom Web";
  const lower = raw.toLowerCase();
  if (lower.includes("shopify")) return "Shopify";
  if (lower.includes("woocommerce") || lower.includes("wordpress")) return "WordPress";
  if (lower.includes("next.js")) return "Next.js";
  if (lower.includes("react")) return "React";
  if (lower.includes("content")) return "SEO & Content";
  return raw.split(/[+(]/)[0].trim();
};

const shortSector = (raw?: string): string => {
  if (!raw) return "Digital Brand";
  const lower = raw.toLowerCase();
  if (lower.includes("marine")) return "Marine Eng.";
  if (lower.includes("industrial")) return "Manufacturing";
  if (lower.includes("health food")) return "Health Food";
  if (lower.includes("fashion")) return "Fashion";
  if (lower.includes("financial") || lower.includes("real estate")) return "Wealth & Realty";
  if (lower.includes("sports")) return "Sports Media";
  return raw.split("&")[0].trim();
};

const shortLocation = (raw?: string): string => {
  if (!raw) return "Global";
  return raw.split(",")[0].trim();
};

const formatDisciplines = (p: NormalizedProject): string => {
  const names = p.categories.slice(0, 2).map((c) =>
    c.name === "Website Development" && p.categories.length > 1 ? "Website" : c.name,
  );
  return names.join(" + ");
};

const SelectedWork = () => {
  const [projects, setProjects] = useState<FeaturedProject[]>([]);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/project?slug=${FEATURED_SLUGS.join(",")}&per_page=${FEATURED_SLUGS.length}&_embed=1&acf_format=standard`)
      .then((r) => (r.ok ? (r.json() as Promise<RawFeaturedProject[]>) : []))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        const rank = (s: string) => FEATURED_SLUGS.indexOf(s);
        const mapped = [...data]
          .sort((a, b) => rank(a.slug) - rank(b.slug))
          .map((raw): FeaturedProject => {
            const base = normalize(raw);
            const delivLines = (raw.acf?.deliverables ?? "")
              .split(/\r?\n/)
              .map((l) => l.trim())
              .filter(Boolean);
            return {
              ...base,
              industry: shortSector(raw.acf?.industry),
              location: shortLocation(raw.acf?.location),
              platform: shortPlatform(raw.acf?.platform),
              deliverableCount: delivLines.length,
            };
          });
        setProjects(mapped);
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [projects.length]);

  const move = (dir: 1 | -1) => {
    const el = trackRef.current;
    const item = el?.querySelector("li");
    if (!el || !item) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: dir * (item.getBoundingClientRect().width + gap), behavior: "smooth" });
  };

  const navBtn =
    "keep-round flex h-10 w-10 items-center justify-center border border-foreground/20 text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-white disabled:opacity-30 disabled:hover:border-foreground/20 disabled:hover:bg-transparent disabled:hover:text-foreground";

  return (
    <Section id="projects-section" tone="white" bleed>
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10">
        <Reveal className="mb-10 md:mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <H2>Brands we've built and grown.</H2>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={atStart || loading}
              aria-label="Previous project"
              className={navBtn}
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              disabled={atEnd || loading}
              aria-label="Next project"
              className={navBtn}
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`animate-pulse ${i >= 2 ? "sm:hidden lg:block" : ""}`}>
                <div className="aspect-square rounded-2xl bg-foreground/[0.07]" />
                <div className="mt-4 h-5 w-2/3 bg-foreground/[0.07]" />
                <div className="mt-2 h-4 w-1/2 bg-foreground/[0.05]" />
              </div>
            ))}
          </div>
        ) : (
          <ul
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto md:gap-6 [--n:1.15] sm:[--n:2.15] lg:[--n:4] [--g:20px] md:[--g:24px]"
          >
            {projects.map((p, i) => {
              const subtitle = formatDisciplines(p);

              return (
                <li
                  key={p.slug}
                  className="min-w-0 shrink-0 snap-start"
                  style={{ flexBasis: "calc((100% - (var(--n) - 1) * var(--g)) / var(--n))" }}
                >
                  <Reveal delay={(i % 4) * 0.05} className="h-full">
                    <Link to={`/${p.slug}`} className="group flex h-full min-w-0 flex-col">
                      {/* 3D Flip Square Card */}
                      <div className="relative aspect-square w-full [perspective:1200px]">
                        <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                          {/* Front: 1:1 Project Image */}
                          <div className="absolute inset-0 overflow-hidden rounded-2xl bg-foreground/[0.06] [backface-visibility:hidden]">
                            <img
                              src={p.img}
                              alt={p.title}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          {/* Back: Dark 2×2 Project Snapshot */}
                          <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-4 text-white [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-kola-dark">
                                <Zap size={11} className="shrink-0" aria-hidden="true" />
                                Project Snapshot
                              </span>
                              <span className="truncate text-[11px] font-medium text-white/45">
                                {p.title.split(" ")[0]}
                              </span>
                            </div>

                            {/* 2×2 Stats / Facts Tiles */}
                            <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
                              <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 text-center">
                                <span className="block truncate font-display text-[15px] font-semibold leading-tight text-kola-dark md:text-[16px]">
                                  {p.platform}
                                </span>
                                <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/45">
                                  Platform
                                </span>
                              </div>
                              <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 text-center">
                                <span className="block truncate font-display text-[15px] font-semibold leading-tight text-white md:text-[16px]">
                                  {p.industry}
                                </span>
                                <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/45">
                                  Sector
                                </span>
                              </div>
                              <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 text-center">
                                <span className="block truncate font-display text-[15px] font-semibold leading-tight text-white md:text-[16px]">
                                  {p.location}
                                </span>
                                <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/45">
                                  Market
                                </span>
                              </div>
                              <div className="rounded-xl border border-white/[0.07] bg-white/[0.04] px-3 py-3 text-center">
                                <span className="block font-display text-[15px] font-semibold leading-tight text-kola-dark md:text-[16px]">
                                  {p.deliverableCount > 0 ? `${p.deliverableCount}+` : "Full Scope"}
                                </span>
                                <span className="mt-1 block text-[9.5px] font-medium uppercase tracking-[0.1em] text-white/45">
                                  Deliverables
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <span className="truncate text-[11px] font-medium text-white/55">
                                {subtitle || p.platform}
                              </span>
                              <ArrowUpRight size={14} className="shrink-0 text-kola-dark" aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Open Footer below card */}
                      <div className="mt-3.5 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-[17px] font-semibold leading-snug tracking-[-0.02em] text-foreground">
                            {p.title}
                          </h3>
                          {subtitle && (
                            <p className="mt-0.5 truncate text-[13px] text-foreground/55">
                              {subtitle}
                            </p>
                          )}
                        </div>
                        <ArrowRight
                          size={16}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-foreground/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-kola"
                        />
                      </div>
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Section>
  );
};

export default SelectedWork;
