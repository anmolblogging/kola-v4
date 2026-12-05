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
import { Hi, Section, SectionHeader, TextLink } from "./ui";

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
    <Section id="projects-section" tone="white">
      <SectionHeader
        chip="Our work"
        title={
          <>
            Brands we've built <Hi>and grown.</Hi>
          </>
        }
        intro="A few of the 199+ businesses we've helped get online, get found and get customers."
        action={
          <Link to="/projects">
            <TextLink>View all projects</TextLink>
          </Link>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
          {FEATURED_SLUGS.slice(0, 3).map((s) => (
            <div key={s} className="animate-pulse">
              <div className="r-14 aspect-[3/2] bg-foreground/[0.07]" />
              <div className="mt-5 h-6 w-1/2 bg-foreground/[0.07]" />
              <div className="mt-3 h-[27px] w-2/3 bg-foreground/[0.05]" />
            </div>
          ))}
        </div>
      ) : (
        <div className="kola-marquee-wrap fade-edges overflow-hidden">
          <ul
            className="kola-marquee flex w-max items-stretch"
            style={{ ["--marquee-speed" as string]: "38s" }}
          >
            {[...projects, ...projects].map((p, i) => {
              const dup = i >= projects.length;
              return (
                <li
                  key={`${p.slug}-${i}`}
                  aria-hidden={dup}
                  className="w-[300px] sm:w-[360px] md:w-[410px] shrink-0 pr-6 md:pr-8"
                >
                  <Link
                    to={`/${p.slug}`}
                    tabIndex={dup ? -1 : undefined}
                    className="group flex h-full min-w-0 flex-col"
                  >
                    <div className="r-14 relative aspect-[3/2] overflow-hidden bg-foreground/[0.07]">
                      <img
                        src={p.img}
                        alt={dup ? "" : p.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <h3 className="font-display text-[22px] font-medium leading-tight tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-1">
                        {p.title}
                      </h3>
                      <ArrowUpRight
                        size={20}
                        className="mt-0.5 shrink-0 text-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="no-scrollbar mt-3 flex flex-nowrap gap-1.5 overflow-x-auto">
                      {p.categories.slice(0, 3).map((c) => (
                        <span
                          key={c.slug}
                          className="r-20 shrink-0 whitespace-nowrap border border-foreground/15 px-2.5 py-1 text-[12.5px] leading-none text-foreground/70"
                        >
                          {c.name}
                        </span>
                      ))}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Section>
  );
};

export default SelectedWork;
