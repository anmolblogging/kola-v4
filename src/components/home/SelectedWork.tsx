import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  FEATURED_SLUGS,
  WP_API_BASE,
  normalize,
  type NormalizedProject,
  type WPProject,
} from "@/components/ProjectsSection";
import { Arrow, Hi, Reveal, Section, SectionHeader, btn } from "./ui";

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
    <Section id="projects-section">
      <SectionHeader
        chip="Our work"
        title={
          <>
            Brands we've built <Hi>and grown.</Hi>
          </>
        }
        intro="A few of the 199+ businesses we've helped get online, get found and get customers."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {loading
          ? FEATURED_SLUGS.map((s) => (
              <div key={s} className="r-20 animate-pulse bg-white p-2.5">
                <div className="r-14 aspect-[3/2] bg-black/[0.05]" />
                <div className="mx-2.5 mt-5 h-5 w-1/2 bg-black/[0.05]" />
                <div className="mx-2.5 mt-3 mb-3 h-4 w-1/3 bg-black/[0.04]" />
              </div>
            ))
          : projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.07} className="h-full">
                <Link
                  to={`/${p.slug}`}
                  className="r-20 group flex h-full flex-col bg-white card-shadow p-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(16,16,24,0.35)]"
                >
                  <div className="r-14 relative aspect-[3/2] overflow-hidden bg-[#e6e6e8]">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                    />
                    <span className="keep-round absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                    <h3 className="font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">{p.title}</h3>
                    <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto">
                      {p.categories.slice(0, 3).map((c) => (
                        <span
                          key={c.slug}
                          className="r-20 shrink-0 whitespace-nowrap bg-[#f3f3f5] px-2.5 py-1 text-[12px] font-medium text-foreground/65"
                        >
                          {c.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
      </div>

      <Reveal className="mt-8 flex justify-center">
        <Link to="/projects" className={btn.dark}>
          View all projects
          <Arrow />
        </Link>
      </Reveal>
    </Section>
  );
};

export default SelectedWork;
