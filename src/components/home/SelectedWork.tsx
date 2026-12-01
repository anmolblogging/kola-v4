import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  FEATURED_SLUGS,
  WP_API_BASE,
  normalize,
  type NormalizedProject,
  type WPProject,
} from "@/components/ProjectsSection";
import { Container, Eyebrow, Heading, Reveal, btnPrimary, arrowNudge } from "./ui";

const SelectedWork = () => {
  const [projects, setProjects] = useState<NormalizedProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/project?slug=${FEATURED_SLUGS.join(",")}&per_page=${FEATURED_SLUGS.length}&_embed=1`)
      .then((r) => (r.ok ? (r.json() as Promise<WPProject[]>) : []))
      .then((data) => {
        if (cancelled || !Array.isArray(data)) return;
        const rank = (s: string) => FEATURED_SLUGS.indexOf(s);
        setProjects([...data].sort((a, b) => rank(a.slug) - rank(b.slug)).map(normalize));
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="projects-section" className="py-20 md:py-28 border-t border-border">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
          <Reveal className="max-w-[760px]">
            <Eyebrow n="03">Selected work</Eyebrow>
            <Heading className="mt-6" lead="Brands we've built and grown," strong="across six markets." />
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/projects" className={btnPrimary}>
              View all projects
              <ArrowRight size={15} className={arrowNudge} />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 md:gap-y-12">
          {loading
            ? FEATURED_SLUGS.map((s) => (
                <div key={s} className="animate-pulse">
                  <div className="aspect-[3/2] bg-foreground/[0.06]" />
                  <div className="mt-5 h-5 w-1/2 bg-foreground/[0.06]" />
                  <div className="mt-3 h-4 w-1/3 bg-foreground/[0.04]" />
                </div>
              ))
            : projects.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                  <Link to={`/${p.slug}`} className="group block">
                    <div className="relative aspect-[3/2] overflow-hidden bg-white border border-border">
                      <img
                        src={p.img}
                        alt={p.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white text-foreground opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h3 className="text-lg md:text-xl font-semibold tracking-[-0.015em] leading-tight">{p.title}</h3>
                        {p.categories.length > 0 && (
                          <p className="mt-1.5 truncate text-sm text-muted-foreground">
                            {p.categories
                              .slice(0, 2)
                              .map((c) => c.name)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      <span className="font-mono text-xs text-muted-foreground pt-1.5">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
        </div>
      </Container>
    </section>
  );
};

export default SelectedWork;
