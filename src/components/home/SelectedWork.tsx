import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FEATURED_SLUGS,
  WP_API_BASE,
  normalize,
  type NormalizedProject,
  type WPProject,
} from "@/components/ProjectsSection";
import { Reveal, Section, SectionHeader, TextLink } from "./ui";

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
    <Section id="projects-section" className="!pt-0">
      <SectionHeader
        eyebrow="Our work"
        title="Brands we've built and grown."
        aside={
          <Link to="/projects">
            <TextLink>View all projects</TextLink>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {loading
          ? FEATURED_SLUGS.map((s) => (
              <div key={s} className="animate-pulse">
                <div className="r-14 aspect-[3/2] bg-foreground/[0.06]" />
                <div className="mt-5 h-5 w-24 bg-foreground/[0.06]" />
                <div className="mt-3 h-6 w-1/2 bg-foreground/[0.06]" />
              </div>
            ))
          : projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.08}>
                <Link to={`/${p.slug}`} className="group block">
                  <div className="r-14 relative aspect-[3/2] overflow-hidden border border-foreground bg-[#ddd]">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  {p.categories[0] && (
                    <span className="r-20 mt-5 inline-block bg-foreground px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#ebebeb]">
                      {p.categories[0].name}
                    </span>
                  )}
                  <h3 className="mt-3 font-display text-[22px] font-bold leading-tight tracking-[-0.035em]">{p.title}</h3>
                  {p.categories.length > 1 && (
                    <p className="mt-1.5 text-[15px] leading-[22px] text-foreground/65">
                      {p.categories
                        .slice(1, 3)
                        .map((c) => c.name)
                        .join(" · ")}
                    </p>
                  )}
                  <span className="mt-4 flex items-center justify-between border-b border-foreground/20 pb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground/55 transition-colors group-hover:text-foreground">
                    View case study
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </Link>
              </Reveal>
            ))}
      </div>
    </Section>
  );
};

export default SelectedWork;
