import { useEffect, useMemo, useState, memo } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowLeft, Check, Plus, Image as ImageIcon } from "lucide-react";
import LegacyProjectPage from "./ProjectsPage";
import NotFound from "./NotFound";
import Loading from "@/components/Projectpageloader";
import ContactForm from "@/components/ContactForm";
import CTAFooter from "@/components/CTAFooter";
import CustomCursor from "@/components/CustomCursor";
import ProjectCTA from "@/components/ProjectCTA";
import { Arrow, Container, H2, Reveal, Section, btn, line } from "@/components/home/ui";

/* ══════════════════════════════════════════
   Project case-study page, driven by the ACF "Projects" field group.
   Projects not yet filled in with the new fields fall back to the old page.
══════════════════════════════════════════ */

const WP_API = "https://cms.kolacommunications.com/wp-json/wp/v2";
const SITE = "https://kolacommunications.com";

type AcfImage = { url: string; alt?: string; width?: number; height?: number } | false | null | number;

interface ProjectAcf {
  project_name?: string;
  tagline?: string;
  website_url?: string;
  about_client?: string;
  industry?: string;
  location?: string;
  platform?: string;
  year?: string;
  brief?: string;
  approach_heading?: string;
  approach?: string;
  deliverables?: string;
  results?: string;
  hero_image?: AcfImage;
  gallery_image_1?: AcfImage;
  gallery_image_2?: AcfImage;
  gallery_image_3?: AcfImage;
  gallery_image_4?: AcfImage;
  [key: string]: unknown;
}

interface WPProject {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  acf?: ProjectAcf;
  aioseo_head_json?: { title?: string; description?: string; [k: string]: unknown };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string; taxonomy: string }>>;
  };
}

/* ─── helpers ─── */
const decode = (s = "") => {
  if (typeof document === "undefined") return s;
  const t = document.createElement("textarea");
  t.innerHTML = s;
  return t.value;
};
const lines = (s?: string) => (s ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const hasNewFields = (p: WPProject) => Boolean(p.acf?.brief || p.acf?.approach);
const imgUrl = (i?: AcfImage) => (i && typeof i === "object" ? i.url : "");
const host = (url?: string) => {
  try { return url ? new URL(url).hostname.replace(/^www\./, "") : ""; } catch { return ""; }
};
const fetchProject = (slug: string) =>
  fetch(`${WP_API}/project?slug=${encodeURIComponent(slug)}&_embed=1&acf_format=standard`)
    .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() as Promise<WPProject[]>; })
    .then((d) => d[0] ?? null);

/* Same order as the services list on the homepage and /services */
const SERVICE_ORDER = [
  "website-development", "seo-aeo-geo", "ai-automation", "mobile-app-development", "performance-marketing",
  "lead-generation-conversion", "social-media-marketing", "content-creation-strategy", "brand-identity-design",
];
// Tech-stack tags first (what the site is built on), then everything else
const TECH_TAGS = ["wordpress", "woocommerce", "shopify", "custom-theme", "elementor", "next-js", "nuxt-js", "react-js", "node-js", "tailwind-css", "headless-cms", "custom-coded"];
const tagRank = (slug: string) => { const i = TECH_TAGS.indexOf(slug); return i === -1 ? 99 : i; };
const serviceRank = (slug: string) => { const i = SERVICE_ORDER.indexOf(slug); return i === -1 ? 99 : i; };

/* Show grey placeholders where images will go while projects have none.
   Set to false (or add the images in WordPress) before launch. */
const SHOW_IMAGE_PLACEHOLDERS = false;

const ImagePlaceholder = ({ label, size, className = "" }: { label: string; size: string; className?: string }) => (
  <div className={`flex flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,#f4f4f4_0_12px,#efefef_12px_24px)] text-black/35 ${className}`}>
    <ImageIcon size={26} strokeWidth={1.5} />
    <p className="text-[13px] font-medium text-black/45">{label}</p>
    <p className="text-[11px]">{size}</p>
  </div>
);

/* Static class names so Tailwind keeps them */
const LG_COLS: Record<number, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

/* ─── small UI pieces ─── */
/* A labelled row: the label stays in a sticky left column on desktop, content on the right */
const SectionRow = ({ label, children, id }: { label: string; children: React.ReactNode; id?: string }) => (
  <section
    id={id}
    className={`grid scroll-mt-28 grid-cols-1 gap-5 border-t ${line} py-10 first:border-t-0 first:pt-0 last:pb-0 md:py-14 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16`}
  >
    <p className="flex items-center gap-2.5 self-start text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-foreground/60 lg:sticky lg:top-28 lg:pt-2">
      <span className="h-2 w-2 bg-kola" aria-hidden="true" />
      {label}
    </p>
    <div className="min-w-0">{children}</div>
  </section>
);

const Prose = ({ html }: { html: string }) => (
  <div
    className="max-w-[760px] space-y-5 break-words text-[17px] leading-[1.75] text-foreground/80 md:text-[18px] [&_strong]:font-semibold [&_strong]:text-foreground [&_a]:font-medium [&_a]:text-[hsl(var(--kola))] [&_a]:underline [&_a]:underline-offset-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_li]:marker:text-[hsl(var(--kola))] [&_h3]:font-display [&_h3]:text-[22px] [&_h3]:font-medium [&_h3]:tracking-[-0.02em] [&_h3]:text-foreground [&_img]:h-auto [&_img]:max-w-full"
    dangerouslySetInnerHTML={{ __html: html }}
  />
);

const PILL =
  "r-20 inline-flex shrink-0 items-center whitespace-nowrap border border-foreground/15 px-3 py-1.5 text-[13px] font-medium leading-none text-foreground/70";

/* Card-less media item: image, then title and meta straight on the band */
const MEDIA_GRID = "grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3";

const Faq = memo(({ items }: { items: { q: string; a: string }[] }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className={`max-w-[820px] border-t ${line}`}>
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className={`border-b ${line}`}>
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`case-faq-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[18px] font-medium leading-snug tracking-[-0.02em] md:py-6 md:text-[21px]"
              >
                <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">{f.q}</span>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 transition-all duration-300 ${on ? "rotate-45 text-kola" : "text-foreground/50"}`}
                />
              </button>
            </h3>
            {/* Always in the DOM so search engines and AI tools can read it */}
            <div
              id={`case-faq-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[68ch] pb-6 pr-10 text-[16px] leading-[26px] text-foreground/65 md:text-[17px] md:leading-[28px]">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
});

/* ══════════════════════════════════════════
   PAGE
══════════════════════════════════════════ */
const CaseStudy = ({ project }: { project: WPProject }) => {
  const a = project.acf ?? {};
  const [contactOpen, setContactOpen] = useState(false);
  const [more, setMore] = useState<WPProject[]>([]);

  const name = a.project_name || decode(project.title.rendered);
  const terms = project._embedded?.["wp:term"]?.flat() ?? [];
  const services = terms
    .filter((t) => t.taxonomy === "project-category")
    .sort((x, y) => serviceRank(x.slug) - serviceRank(y.slug))
    .map((t) => decode(t.name));
  const heroImg = imgUrl(a.hero_image) || project._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";
  const tags = terms
    .filter((t) => t.taxonomy === "project-tag")
    .sort((x, y) => tagRank(x.slug) - tagRank(y.slug))
    .map((t) => ({ slug: t.slug, name: decode(t.name) }));
  const deliverables = lines(a.deliverables);
  const results = lines(a.results);
  const faqs = [1, 2, 3, 4, 5]
    .map((n) => ({ q: String(a[`faq_${n}_question`] ?? "").trim(), a: String(a[`faq_${n}_answer`] ?? "").trim() }))
    .filter((f) => f.q && f.a);
  const overview = project.content?.rendered?.trim();
  const site = host(a.website_url);

  const details = [
    { label: "Industry", value: a.industry },
    { label: "Platform", value: a.platform },
    { label: "Services", value: services.join(", ") },
    { label: "Location", value: a.location },
  ].filter((d) => d.value);
  if (a.year && details.length < 4) details.push({ label: "Year", value: a.year });

  const hasBody = Boolean(
    a.about_client || overview || a.brief || a.approach || deliverables.length || results.length || faqs.length || tags.length
  );

  const seoTitle = project.aioseo_head_json?.title || `${name} | Case study | Kola Communications`;
  const seoDesc = project.aioseo_head_json?.description || a.tagline || "";
  const canonical = `${SITE}/project/${project.slug}`;

  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API}/project?per_page=4&exclude=${project.id}&_embed=1&_fields=id,slug,title,acf.project_name,acf.industry,acf.tagline,_links,_embedded`)
      .then((r) => r.json())
      .then((d) => { if (!cancelled && Array.isArray(d)) setMore(d.slice(0, 3)); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [project.id]);

  const jsonLd = useMemo(() => {
    const graph: object[] = [
      {
        "@type": "CreativeWork",
        name: `${name} case study`,
        headline: a.tagline || name,
        url: canonical,
        about: a.about_client || undefined,
        creator: { "@type": "Organization", name: "Kola Communications", url: SITE },
        ...(a.website_url ? { mentions: { "@type": "Organization", name, url: a.website_url } } : {}),
        ...(heroImg ? { image: heroImg } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/projects` },
          { "@type": "ListItem", position: 3, name, item: canonical },
        ],
      },
    ];
    if (faqs.length)
      graph.push({
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      });
    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  }, [name, a.tagline, a.about_client, a.website_url, canonical, heroImg, faqs]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{decode(seoTitle)}</title>
        {seoDesc && <meta name="description" content={decode(seoDesc)} />}
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={decode(seoTitle)} />
        {seoDesc && <meta property="og:description" content={decode(seoDesc)} />}
        <meta property="og:url" content={canonical} />
        {heroImg && <meta property="og:image" content={heroImg} />}
        <script type="application/ld+json">{jsonLd}</script>
      </Helmet>
      <CustomCursor />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      <main>
        <article>
          {/* ═══ HERO: title and summary on the left, then the wide 3:2 image and the facts row ═══ */}
          <header className="pt-36 md:pt-48 pb-16 md:pb-[104px]">
            <Container>
              <Reveal>
                <nav aria-label="Breadcrumb" className="mb-8">
                  <Link
                    to="/projects"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-foreground/55 transition-colors hover:text-kola"
                  >
                    <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" /> All projects
                  </Link>
                </nav>

                {services.length > 0 && (
                  <ul className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
                    {services.map((s) => (
                      <li key={s} className={PILL}>{s}</li>
                    ))}
                  </ul>
                )}

                <h1 className="mt-6 max-w-[18ch] break-words font-display text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-balance">
                  {name}
                </h1>

                <div className={`mt-10 grid grid-cols-1 gap-8 border-t ${line} pt-8 md:mt-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
                  <div>
                    {a.tagline && (
                      <p className="max-w-[56ch] text-[17px] leading-[28px] text-foreground/65 md:text-[19px] md:leading-[31px]">
                        {a.tagline}
                      </p>
                    )}
                  </div>
                  <div className="flex min-w-0 flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-start lg:justify-end">
                    {a.website_url && (
                      <a href={a.website_url} target="_blank" rel="noopener noreferrer" className={`${btn.primary} max-w-full`}>
                        <span className="truncate">Visit {site || "website"}</span>
                        <ArrowUpRight size={16} className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    )}
                    <button type="button" onClick={() => setContactOpen(true)} className={btn.outline}>
                      Start a similar project
                    </button>
                  </div>
                </div>
              </Reveal>

              {(heroImg || SHOW_IMAGE_PLACEHOLDERS) && (
                <Reveal delay={0.1} className="mt-12 md:mt-16">
                  <figure>
                    {heroImg ? (
                      <div className="r-14 relative aspect-[3/2] overflow-hidden bg-foreground/[0.06]">
                        <img
                          src={heroImg}
                          alt={`${name} website designed by Kola Communications`}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <ImagePlaceholder label="Featured image" size="1536 × 1024" className="r-14 aspect-[3/2] w-full" />
                    )}
                  </figure>
                </Reveal>
              )}

              {/* ═══ KEY DETAILS: one row, divided by hairlines ═══ */}
              {details.length > 0 && (
                <Reveal className="mt-12 md:mt-16">
                  <dl className={`grid grid-cols-2 ${LG_COLS[Math.min(details.length, 4)]} gap-x-6 border-t ${line} lg:gap-x-0 lg:border-b`}>
                    {details.map((d) => (
                      <div
                        key={d.label}
                        className={`min-w-0 border-b ${line} py-6 lg:border-b-0 lg:border-l lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0`}
                      >
                        <dt className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/55">{d.label}</dt>
                        <dd className="break-words font-display text-[17px] font-medium leading-snug tracking-[-0.02em] md:text-[20px]">{d.value}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              )}
            </Container>
          </header>

          {/* ═══ BODY: label column on the left, content on the right ═══ */}
          {hasBody && (
            <Section tone="white">
              {(a.about_client || overview) && (
                <SectionRow label="Overview">
                  {a.about_client && (
                    <p className="mb-7 max-w-[820px] font-display text-[22px] font-medium leading-[1.35] tracking-[-0.025em] text-foreground md:text-[28px]">{a.about_client}</p>
                  )}
                  {overview && <Prose html={overview} />}
                </SectionRow>
              )}

              {a.brief && (
                <SectionRow label="The brief">
                  <h2 className="sr-only">The brief</h2>
                  <p className="max-w-[760px] text-[17px] leading-[1.75] text-foreground/80 md:text-[18px]">{a.brief}</p>
                </SectionRow>
              )}

              {a.approach && (
                <SectionRow label="Our approach">
                  {a.approach_heading && (
                    <h2 className="mb-6 max-w-[760px] font-display text-[28px] font-medium leading-[1.12] tracking-[-0.035em] md:text-[36px]">{a.approach_heading}</h2>
                  )}
                  <Prose html={a.approach} />
                </SectionRow>
              )}

              {deliverables.length > 0 && (
                <SectionRow label="What we delivered">
                  <h2 className="sr-only">What we delivered</h2>
                  <ul className={`grid max-w-[900px] grid-cols-1 gap-x-12 border-t ${line} md:grid-cols-2`}>
                    {deliverables.map((d) => (
                      <li key={d} className={`flex items-start gap-3 border-b ${line} py-4 text-[16px] leading-[26px] text-foreground/80 md:text-[17px]`}>
                        <Check size={17} strokeWidth={2.5} className="mt-1 shrink-0 text-kola" aria-hidden="true" />
                        <span className="min-w-0">{d}</span>
                      </li>
                    ))}
                  </ul>
                </SectionRow>
              )}

              {results.length > 0 && (
                <SectionRow label="Results">
                  <h2 className="sr-only">Results</h2>
                  <ul className={`max-w-[900px] border-t ${line}`}>
                    {results.map((r) => (
                      <li key={r} className={`border-b ${line} py-6 font-display text-[22px] font-medium leading-snug tracking-[-0.025em] md:py-7 md:text-[28px]`}>{r}</li>
                    ))}
                  </ul>
                </SectionRow>
              )}

              {faqs.length > 0 && (
                <SectionRow label="FAQs" id="faqs">
                  <h2 className="sr-only">Frequently asked questions</h2>
                  <Faq items={faqs} />
                </SectionRow>
              )}

              {/* Tags sit below the FAQs */}
              {tags.length > 0 && (
                <SectionRow label="Tags">
                  <h2 className="sr-only">Project tags</h2>
                  <ul className="flex max-w-[900px] flex-wrap gap-2">
                    {tags.map((t) => (
                      <li key={t.slug}>
                        <Link
                          to={`/projects?tag=${encodeURIComponent(t.slug)}`}
                          className={`${PILL} transition-colors duration-150 hover:border-kola hover:text-kola`}
                        >
                          {t.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </SectionRow>
              )}
            </Section>
          )}
        </article>

        {/* ═══ MORE PROJECTS ═══ */}
        {more.length > 0 && (
          <Section label="More projects">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-5 md:mb-16">
              <H2>More projects</H2>
              <Link to="/projects" className={btn.outline}>
                View all
                <Arrow />
              </Link>
            </Reveal>
            <ul className={MEDIA_GRID}>
              {more.map((p, i) => {
                const pname = p.acf?.project_name || decode(p.title.rendered);
                const img = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
                return (
                  <li key={p.id} className="min-w-0">
                    <Reveal delay={(i % 3) * 0.07} className="h-full">
                      <Link to={`/${p.slug}`} className="group flex h-full min-w-0 flex-col">
                        <div className="r-14 relative aspect-[3/2] overflow-hidden bg-foreground/[0.06]">
                          {img && (
                            <img
                              src={img}
                              alt={pname}
                              loading="lazy"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                            />
                          )}
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col pt-5">
                          <h3 className="flex items-start justify-between gap-4 font-display text-[22px] font-medium leading-tight tracking-[-0.03em]">
                            <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">{pname}</span>
                            <ArrowUpRight
                              size={20}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-foreground/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola"
                            />
                          </h3>
                          {p.acf?.industry && (
                            <div className="no-scrollbar mt-auto flex flex-nowrap gap-1.5 overflow-x-auto pt-3">
                              <span className="r-20 shrink-0 whitespace-nowrap border border-foreground/15 px-2.5 py-1 text-[12.5px] font-medium text-foreground/65">
                                {p.acf.industry}
                              </span>
                            </div>
                          )}
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </Section>
        )}

        {/* ═══ CTA ═══ */}
        <ProjectCTA
          chip="Work with us"
          title={<>Planning something like {name}? Let's talk.</>}
          buttonLabel="Start your project"
          onStart={() => setContactOpen(true)}
        />
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

const ProjectDetail = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const initial = typeof window !== "undefined" ? (window as any).__INITIAL_DATA__?.project : null;
  const [project, setProject] = useState<WPProject | null | undefined>(
    initial?.slug === slug ? initial : undefined
  );

  useEffect(() => {
    if (project && project.slug === slug) return;
    let cancelled = false;
    setProject((p) => (p?.slug === slug ? p : undefined));
    fetchProject(slug)
      .then((p) => { if (!cancelled) setProject(p); })
      .catch(() => { if (!cancelled) setProject(null); });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (project === undefined) return <Loading />;
  if (project === null) return <NotFound />;
  if (!hasNewFields(project)) return <LegacyProjectPage />;
  return (
    <AnimatePresence mode="wait">
      <motion.div key={project.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        <CaseStudy project={project} />
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetail;
