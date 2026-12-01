import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  FEATURED_SLUGS,
  WP_API_BASE,
  normalize,
  type NormalizedProject,
  type WPProject,
} from "@/components/ProjectsSection";
import { ArrowDot, Container, Eyebrow, Heading, Reveal, btnPrimary, arrowNudge } from "./ui";

const EASE = [0.22, 1, 0.36, 1] as const;

const ProjectCard = ({ p, i }: { p: NormalizedProject; i: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: EASE }}
  >
    <Link
      to={`/${p.slug}`}
      className="group r-20 block bg-white border border-black/[0.06] p-2.5 md:p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]"
    >
      <div className="r-14 relative aspect-[3/2] overflow-hidden bg-[#e4e4e4]">
        <motion.img
          src={p.img}
          alt={p.title}
          loading="lazy"
          initial={{ scale: 1.18 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <span className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
        <span className="r-20 absolute left-3 top-3 md:left-4 md:top-4 bg-white/90 backdrop-blur px-3 py-1 font-mono text-[11px] text-foreground">
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 px-2 md:px-3 pt-4 pb-2 md:pt-5 md:pb-3">
        <div className="min-w-0">
          <h3 className="font-display text-xl md:text-2xl font-semibold leading-tight tracking-[-0.03em]">{p.title}</h3>
          {p.categories.length > 0 && (
            <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto">
              {p.categories.slice(0, 3).map((c) => (
                <span
                  key={c.slug}
                  className="r-20 shrink-0 whitespace-nowrap bg-[#f0f0f0] px-2.5 py-1 text-[11.5px] text-foreground/70"
                >
                  {c.name}
                </span>
              ))}
            </div>
          )}
        </div>
        <ArrowDot>
          <ArrowUpRight size={17} />
        </ArrowDot>
      </div>
    </Link>
  </motion.div>
);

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
    <section id="projects-section" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <Reveal className="max-w-[760px]">
            <Eyebrow>Case studies</Eyebrow>
            <Heading className="mt-6" lead="Work that moved" strong="the numbers." />
          </Reveal>
          <Reveal delay={0.1}>
            <Link to="/projects" className={btnPrimary}>
              View all projects
              <ArrowRight size={15} className={arrowNudge} />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {loading
            ? FEATURED_SLUGS.map((s) => (
                <div key={s} className="r-20 animate-pulse bg-white p-3">
                  <div className="r-14 aspect-[3/2] bg-black/[0.05]" />
                  <div className="mt-5 mx-3 h-6 w-1/2 bg-black/[0.05]" />
                  <div className="mt-3 mx-3 mb-3 h-5 w-1/3 bg-black/[0.04]" />
                </div>
              ))
            : projects.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}
        </div>
      </Container>
    </section>
  );
};

export default SelectedWork;
