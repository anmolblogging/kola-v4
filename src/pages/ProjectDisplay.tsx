import {
  useState,
  useEffect,
  useCallback,
  memo,
} from "react";
import { useSearchParams, useNavigate, Link, useLocation, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ProjectCTA from "@/components/ProjectCTA";
import { Container, Hi, PageHero, Reveal } from "@/components/home/ui";
import { setCachedSlugType } from "./SlugResolver";

/* ══════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════ */

const WP_API_BASE = "https://cms.kolacommunications.com/wp-json/wp/v2";
const PER_PAGE = 9;

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */

export interface WPTaxonomyItem {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface ProjectTaxonomyItem {
  id?: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

interface AioseoSchema {
  "@context"?: string;
  "@graph"?: Array<{
    "@type": string;
    articleSection?: string;
    image?: { "@type": string; url: string; width: number; height: number };
    [key: string]: unknown;
  }>;
  articleSection?: string;
  [key: string]: unknown;
}

interface AioseoHeadJson {
  schema?: AioseoSchema;
  [key: string]: unknown;
}

interface WPProject {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  "project-category"?: number[];
  "project-tag"?: number[];
  aioseo_head_json?: AioseoHeadJson;
  acf?: {
    live_url?: string;
    hover_img?: string;
    tags?: string[];
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string }>;
    "wp:term"?: Array<Array<{
      id: number;
      name: string;
      slug: string;
      taxonomy: string;
      link?: string;
    }>>;
  };
}

interface NormalizedProject {
  id: number;
  slug: string;
  title: string;
  img: string;
  hoverImg: string;
  categories: ProjectTaxonomyItem[];
  tags: ProjectTaxonomyItem[];
  allTerms: ProjectTaxonomyItem[];
  liveUrl: string;
}

interface FetchState {
  projects: NormalizedProject[];
  loading: boolean;
  totalPages: number;
  totalItems: number;
}

/* ══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */

const decodeHtmlEntities = (str: string): string => {
  if (typeof document === "undefined") return str;
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
};

const getArticleSection = (p: WPProject): string => {
  const schema = p.aioseo_head_json?.schema as AioseoSchema | undefined;
  if (!schema) return "";
  if (Array.isArray(schema["@graph"])) {
    const article = schema["@graph"].find(
      (n: any) => n["@type"] === "Article" || n["@type"] === "NewsArticle" || n["@type"] === "WebPage"
    );
    if (article?.articleSection) return article.articleSection as string;
  }
  if (typeof schema.articleSection === "string") return schema.articleSection;
  return "";
};

const normalizeProject = (p: WPProject): NormalizedProject => {
  if (p.slug) {
    setCachedSlugType(p.slug, "project");
  }
  const img =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? "/placeholder.jpg";

  const rawSection = getArticleSection(p);
  const categories: ProjectTaxonomyItem[] = [];
  const tags: ProjectTaxonomyItem[] = [];
  const seenSlugs = new Set<string>();

  if (Array.isArray(p._embedded?.["wp:term"])) {
    p._embedded["wp:term"].forEach((group) => {
      if (Array.isArray(group)) {
        group.forEach((term: any) => {
          if (term?.name) {
            const decodedName = decodeHtmlEntities(term.name);
            const slug = term.slug || decodedName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const item: ProjectTaxonomyItem = {
              id: term.id,
              name: decodedName,
              slug,
              taxonomy: term.taxonomy,
            };
            if (term.taxonomy === "project-category" || term.taxonomy === "category") {
              categories.push(item);
            } else if (term.taxonomy === "project-tag" || term.taxonomy === "post_tag") {
              tags.push(item);
            } else {
              tags.push(item);
            }
          }
        });
      }
    });
  }

  // Fallback for tags if embedded terms didn't provide any
  if (tags.length === 0) {
    if (rawSection) {
      rawSection.split(",").map((t: string) => t.trim()).filter(Boolean).slice(0, 3).forEach((name) => {
        const decoded = decodeHtmlEntities(name);
        tags.push({
          name: decoded,
          slug: decoded.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          taxonomy: "project-tag",
        });
      });
    } else if (p.acf?.tags && Array.isArray(p.acf.tags)) {
      p.acf.tags.forEach((name) => {
        const decoded = decodeHtmlEntities(name);
        tags.push({
          name: decoded,
          slug: decoded.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
          taxonomy: "project-tag",
        });
      });
    }
  }

  const allTerms: ProjectTaxonomyItem[] = [];
  [...categories, ...tags].forEach((t) => {
    if (!seenSlugs.has(t.slug)) {
      seenSlugs.add(t.slug);
      allTerms.push(t);
    }
  });

  return {
    id: p.id,
    slug: p.slug,
    title: decodeHtmlEntities(p.title.rendered),
    img,
    hoverImg: p.acf?.hover_img ?? img,
    categories,
    tags,
    allTerms,
    liveUrl: p.acf?.live_url ?? "",
  };
};

/* ══════════════════════════════════════════
   HOOKS
══════════════════════════════════════════ */

const useProjectCategories = () => {
  const [categories, setCategories] = useState<WPTaxonomyItem[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/project-category?per_page=50&hide_empty=true`)
      .then((r) => r.json() as Promise<WPTaxonomyItem[]>)
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setCategories(
            data
              .map((c) => ({ ...c, name: decodeHtmlEntities(c.name) }))
              .filter((c) => c.count > 0)
              .sort((a, b) => b.count - a.count)
          );
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return categories;
};

const useProjectTags = () => {
  const [tags, setTags] = useState<WPTaxonomyItem[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/project-tag?per_page=50&hide_empty=true`)
      .then((r) => r.json() as Promise<WPTaxonomyItem[]>)
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setTags(
            data
              .map((t) => ({ ...t, name: decodeHtmlEntities(t.name) }))
              .filter((t) => t.count > 0)
              .sort((a, b) => b.count - a.count)
          );
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return tags;
};

const useProjects = (
  page: number,
  categorySlug: string | null,
  tagSlug: string | null
): FetchState => {
  const [state, setState] = useState<FetchState>(() => {
    if (
      typeof window !== "undefined" &&
      (window as any).__INITIAL_DATA__?.projects &&
      page === 1 &&
      !categorySlug &&
      !tagSlug
    ) {
      return {
        projects: ((window as any).__INITIAL_DATA__.projects.projects as NormalizedProject[]).map((p) => ({
          ...p,
          categories: Array.isArray(p.categories) ? p.categories : [],
          tags: Array.isArray(p.tags) ? p.tags.filter((t) => t && typeof t === "object") : [],
        })),
        loading: false,
        totalPages: (window as any).__INITIAL_DATA__.projects.totalPages,
        totalItems: (window as any).__INITIAL_DATA__.projects.totalItems,
      };
    }
    return { projects: [], loading: true, totalPages: 1, totalItems: 0 };
  });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));

    if (!categorySlug && !tagSlug) {
      fetch(`${WP_API_BASE}/project?per_page=${PER_PAGE}&page=${page}&_embed=1`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const totalPages = Number(r.headers.get("X-WP-TotalPages") ?? 1);
          const totalItems = Number(r.headers.get("X-WP-Total") ?? 0);
          const data: WPProject[] = await r.json();
          if (!cancelled)
            setState({ projects: data.map(normalizeProject), loading: false, totalPages, totalItems });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    } else {
      fetch(`${WP_API_BASE}/project?per_page=100&_embed=1`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const data: WPProject[] = await r.json();
          if (cancelled) return;
          const normalized = data.map(normalizeProject);
          const filtered = normalized.filter((p) => {
            if (categorySlug) {
              return p.categories.some(
                (c) =>
                  c.slug.toLowerCase() === categorySlug.toLowerCase() ||
                  c.name.toLowerCase() === categorySlug.toLowerCase()
              );
            }
            if (tagSlug) {
              return (
                p.tags.some(
                  (t) =>
                    t.slug.toLowerCase() === tagSlug.toLowerCase() ||
                    t.name.toLowerCase() === tagSlug.toLowerCase()
                ) ||
                p.allTerms.some(
                  (t) =>
                    t.slug.toLowerCase() === tagSlug.toLowerCase() ||
                    t.name.toLowerCase() === tagSlug.toLowerCase()
                )
              );
            }
            return true;
          });
          const totalItems = filtered.length;
          const totalPages = Math.max(1, Math.ceil(totalItems / PER_PAGE));
          const safePage = Math.min(page, totalPages);
          const start = (safePage - 1) * PER_PAGE;
          setState({
            projects: filtered.slice(start, start + PER_PAGE),
            loading: false,
            totalPages,
            totalItems,
          });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    }

    return () => { cancelled = true; };
  }, [page, categorySlug, tagSlug]);

  return state;
};

/* ══════════════════════════════════════════
   PROJECT CARD (same card as the homepage "Our work" grid)
══════════════════════════════════════════ */

interface ProjectCardSubgridProps {
  project: NormalizedProject;
  index: number;
  onCategoryClick: (slug: string) => void;
  onTagClick: (slug: string) => void;
}

const ProjectCardSubgrid = memo(({ project, index, onCategoryClick }: ProjectCardSubgridProps) => {
  const hasHoverImg = Boolean(project.hoverImg) && project.hoverImg !== project.img;

  return (
    <Reveal delay={(index % 3) * 0.07} className="h-full min-w-0">
      <article className="r-20 group relative flex h-full flex-col bg-white card-shadow p-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(16,16,24,0.35)]">
        {/* IMAGE */}
        <div className="r-14 relative aspect-[3/2] overflow-hidden bg-[#e6e6e8]">
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
          />
          {hasHoverImg && (
            <img
              src={project.hoverImg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
          <span
            aria-hidden="true"
            className="keep-round absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white text-foreground opacity-0 transition-all duration-300 group-hover:opacity-100"
          >
            <ArrowUpRight size={17} />
          </span>
        </div>

        {/* TITLE + CATEGORIES */}
        <div className="flex min-w-0 flex-1 flex-col px-3 pb-3 pt-5">
          <h2 className="font-display text-[21px] font-medium leading-tight tracking-[-0.03em]">
            {/* The link stretches over the whole card */}
            <Link
              to={`/${project.slug}`}
              className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-[20px] focus-visible:after:ring-2 focus-visible:after:ring-[hsl(246_76%_55%)]"
            >
              {project.title}
            </Link>
          </h2>

          {project.categories.length > 0 && (
            <div className="no-scrollbar relative z-10 mt-3 flex flex-nowrap gap-1.5 overflow-x-auto">
              {project.categories.map((cat) => (
                <button
                  key={`${cat.taxonomy || "cat"}-${cat.slug}`}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onCategoryClick(cat.slug);
                  }}
                  className="r-20 shrink-0 cursor-pointer whitespace-nowrap bg-[#f3f3f5] px-2.5 py-1 text-[12px] font-medium text-foreground/65 transition-colors duration-150 hover:bg-kola-soft hover:text-kola"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
});

/* ══════════════════════════════════════════
   SKELETON CARD
══════════════════════════════════════════ */

const SkeletonCard = memo(({ index: _index }: { index: number }) => (
  <div className="r-20 animate-pulse bg-white p-2.5" aria-hidden="true">
    <div className="r-14 aspect-[3/2] bg-black/[0.05]" />
    <div className="mx-3 mt-5 h-5 w-1/2 bg-black/[0.05]" />
    <div className="mx-3 mb-3 mt-3 flex gap-1.5">
      <div className="r-20 h-6 w-24 bg-black/[0.04]" />
      <div className="r-20 h-6 w-16 bg-black/[0.04]" />
    </div>
  </div>
));

const GRID = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 items-stretch";

/* ══════════════════════════════════════════
   FILTER TABS & BAR
══════════════════════════════════════════ */

type FilterMode = "category" | "tag";

const FilterModeTabs = memo(({ mode, onSwitch }: { mode: FilterMode; onSwitch: (m: FilterMode) => void }) => (
  <div role="group" aria-label="Filter projects by" className="r-14 flex w-fit gap-1 bg-black/[0.05] p-1">
    {(["category", "tag"] as FilterMode[]).map((m) => (
      <button
        key={m}
        type="button"
        aria-pressed={mode === m}
        onClick={() => onSwitch(m)}
        className={`r-12 h-9 px-4 text-[13.5px] font-medium transition-all duration-200 ${
          mode === m ? "bg-white text-foreground card-shadow" : "text-foreground/55 hover:text-foreground"
        }`}
      >
        {m === "category" ? "Categories" : "Tags"}
      </button>
    ))}
  </div>
));

interface FilterBarProps {
  items: WPTaxonomyItem[];
  activeSlug: string | null;
  allLabel: string;
  onSelect: (slug: string | null) => void;
}

const pillClass = (active: boolean) =>
  `r-20 h-9 shrink-0 whitespace-nowrap px-4 text-[13.5px] font-medium transition-all duration-200 ${
    active
      ? "bg-kola text-white shadow-[0_8px_20px_-8px_hsl(246_76%_55%/0.7)]"
      : "bg-white text-foreground/70 card-shadow hover:text-kola"
  }`;

/* Pills: one sideways-scrolling row on phones, wrapping rows from tablet up */
const FilterBar = memo(({ items, activeSlug, allLabel, onSelect }: FilterBarProps) => {
  if (!items.length) return null;
  return (
    <div
      role="group"
      aria-label={allLabel}
      className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 py-2 md:mx-0 md:flex-wrap md:justify-center md:overflow-visible md:px-0"
    >
      <button type="button" aria-pressed={!activeSlug} onClick={() => onSelect(null)} className={pillClass(!activeSlug)}>
        All
      </button>
      {items.map((item) => (
        <button
          key={item.slug}
          type="button"
          aria-pressed={activeSlug === item.slug}
          onClick={() => onSelect(item.slug === activeSlug ? null : item.slug)}
          className={pillClass(activeSlug === item.slug)}
        >
          {item.name}
        </button>
      ))}
    </div>
  );
});

/* ══════════════════════════════════════════
   ACTIVE FILTER BADGE
══════════════════════════════════════════ */

const ActiveFilterBadge = memo(({ label, onClear }: { label: string; onClear: () => void }) => (
  <motion.div
    key={label}
    initial={{ opacity: 0, scale: 0.9, y: -4 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.9, y: -4 }}
    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
    className="r-20 inline-flex max-w-full items-center gap-1.5 bg-kola-soft py-1 pl-3 pr-1.5 text-[12.5px] font-medium text-kola"
  >
    <span className="truncate">{label}</span>
    <button
      type="button"
      onClick={onClear}
      className="keep-round flex h-5 w-5 shrink-0 items-center justify-center transition-colors hover:bg-kola hover:text-white"
      aria-label="Remove filter"
    >
      <X size={11} strokeWidth={2.2} />
    </button>
  </motion.div>
));

/* ══════════════════════════════════════════
   RESULTS COUNT
══════════════════════════════════════════ */

const ResultsCount = memo(({ total, loading, filterLabel }: {
  total: number; loading: boolean; filterLabel: string | null;
}) => {
  if (loading) return null;
  return (
    <motion.p
      key={`${total}-${filterLabel}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      aria-live="polite"
      className="text-[13px] text-foreground/55"
    >
      {total} {total === 1 ? "project" : "projects"}
      {filterLabel ? ` in "${filterLabel}"` : ""}
    </motion.p>
  );
});

/* ══════════════════════════════════════════
   PAGINATION
══════════════════════════════════════════ */

const PaginationBtn = memo(({ onClick, disabled, active, label, children }: {
  onClick: () => void; disabled?: boolean; active?: boolean; label?: string; children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    aria-current={active ? "page" : undefined}
    className={`r-12 inline-flex h-10 w-10 items-center justify-center text-[14px] font-medium transition-all duration-150 ${
      active
        ? "bg-kola text-white shadow-[0_8px_20px_-8px_hsl(246_76%_55%/0.7)]"
        : "bg-white text-foreground/70 card-shadow hover:text-kola"
    } disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-foreground/70`}
  >
    {children}
  </button>
));

const Pagination = memo(({ page, totalPages, onPageChange }: {
  page: number; totalPages: number; onPageChange: (p: number) => void;
}) => {
  if (totalPages <= 1) return null;
  const getPages = (): (number | "…")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "…")[] = [1];
    if (page > 3) pages.push("…");
    for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++) pages.push(i);
    if (page < totalPages - 2) pages.push("…");
    pages.push(totalPages);
    return pages;
  };
  return (
    <motion.nav
      aria-label="Project pages"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mt-10 flex flex-wrap items-center justify-center gap-2 md:mt-14"
    >
      <PaginationBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} label="Previous page">
        <ChevronLeft size={16} />
      </PaginationBtn>
      {getPages().map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="w-6 text-center text-[14px] text-foreground/40" aria-hidden="true">…</span>
        ) : (
          <PaginationBtn key={p} onClick={() => onPageChange(p as number)} active={p === page} label={`Page ${p}`}>
            {p}
          </PaginationBtn>
        )
      )}
      <PaginationBtn onClick={() => onPageChange(page + 1)} disabled={page === totalPages} label="Next page">
        <ChevronRight size={16} />
      </PaginationBtn>
    </motion.nav>
  );
});

/* ══════════════════════════════════════════
   EMPTY STATE
══════════════════════════════════════════ */

const EmptyState = memo(({ filterLabel, onClear }: { filterLabel: string; onClear: () => void }) => (
  <motion.div
    key="empty"
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.4 }}
    className="r-20 col-span-full flex flex-col items-center justify-center gap-5 bg-white card-shadow px-6 py-20 text-center"
  >
    <p className="text-[16px] leading-[26px] text-foreground/65">
      No projects found for{" "}
      <span className="font-medium text-foreground">"{filterLabel}"</span>
    </p>
    <button
      type="button"
      onClick={onClear}
      className="r-14 inline-flex h-11 items-center gap-2 bg-foreground px-5 text-[14px] font-medium text-white transition-colors hover:bg-black"
    >
      <X size={14} /> Clear filter
    </button>
  </motion.div>
));

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */

const ProjectDisplay = () => {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isCategoryRoute = location.pathname.startsWith("/project-category");
  const isTagRoute = location.pathname.startsWith("/project-tag");
  const categoryParam = searchParams.get("category");
  const tagParam = searchParams.get("tag");
  const pageParam = Number(searchParams.get("page") ?? 1);

  const [filterMode, setFilterMode] = useState<FilterMode>(() =>
    isTagRoute || tagParam ? "tag" : "category"
  );
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(
    isCategoryRoute && routeSlug ? routeSlug : categoryParam
  );
  const [activeTagSlug, setActiveTagSlug] = useState<string | null>(
    isTagRoute && routeSlug ? routeSlug : tagParam
  );
  const [page, setPage] = useState<number>(Math.max(1, pageParam));

  const categories = useProjectCategories();
  const tags = useProjectTags();

  useEffect(() => {
    if (isCategoryRoute && routeSlug) {
      setFilterMode("category");
      setActiveCategorySlug(routeSlug);
      setActiveTagSlug(null);
    } else if (isTagRoute && routeSlug) {
      setFilterMode("tag");
      setActiveTagSlug(routeSlug);
      setActiveCategorySlug(null);
    } else if (categoryParam) {
      setFilterMode("category");
      setActiveCategorySlug(categoryParam);
      setActiveTagSlug(null);
    } else if (tagParam) {
      setFilterMode("tag");
      setActiveTagSlug(tagParam);
      setActiveCategorySlug(null);
    } else {
      setActiveCategorySlug(null);
      setActiveTagSlug(null);
    }
    setPage(Math.max(1, pageParam));
  }, [isCategoryRoute, isTagRoute, routeSlug, categoryParam, tagParam, pageParam]);

  const { projects, loading, totalPages, totalItems } = useProjects(
    page,
    activeCategorySlug,
    activeTagSlug
  );

  const scrollToTop = useCallback(() => {
    setTimeout(() => {
      document.getElementById("projects-display")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 60);
  }, []);

  const handleCategorySelect = useCallback(
    (slug: string | null) => {
      setActiveCategorySlug(slug);
      setActiveTagSlug(null);
      setPage(1);
      if (slug) {
        navigate(`/project-category/${encodeURIComponent(slug)}`);
      } else {
        navigate("/projects");
      }
      scrollToTop();
    },
    [navigate, scrollToTop]
  );

  const handleTagSelect = useCallback(
    (slug: string | null) => {
      setActiveTagSlug(slug);
      setActiveCategorySlug(null);
      setPage(1);
      if (slug) {
        navigate(`/project-tag/${encodeURIComponent(slug)}`);
      } else {
        navigate("/projects");
      }
      scrollToTop();
    },
    [navigate, scrollToTop]
  );

  const handleModeSwitch = useCallback(
    (newMode: FilterMode) => {
      setFilterMode(newMode);
      setActiveCategorySlug(null);
      setActiveTagSlug(null);
      setPage(1);
      navigate("/projects");
      scrollToTop();
    },
    [navigate, scrollToTop]
  );

  const handlePageChange = useCallback(
    (newPage: number) => {
      setPage(newPage);
      const params = new URLSearchParams(location.search);
      if (newPage > 1) {
        params.set("page", String(newPage));
      } else {
        params.delete("page");
      }
      const searchStr = params.toString() ? `?${params.toString()}` : "";
      navigate(`/projects${searchStr}`, { replace: true });
      scrollToTop();
    },
    [location.search, navigate, scrollToTop]
  );

  const activeFilterLabel =
    activeCategorySlug
      ? categories.find((c) => c.slug === activeCategorySlug)?.name ?? activeCategorySlug
      : activeTagSlug
      ? tags.find((t) => t.slug === activeTagSlug)?.name ?? activeTagSlug
      : null;

  const gridKey = `${activeCategorySlug ?? ""}-${activeTagSlug ?? ""}-${page}`;

  const clearActiveFilter = () => {
    if (activeCategorySlug) handleCategorySelect(null);
    else handleTagSelect(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Our Work | Kola Communications Project Portfolio</title>
        <meta name="description" content="Kola Communications portfolio — 100+ WordPress, Shopify and custom coded websites for brands in India, UK, USA, UAE and Australia. Plus SEO, AEO and lead gen." />
        <meta name="keywords" content="Kola Communications Portfolio, Kola Communications Projects, Kola Communications Case Studies, Website Portfolio Mumbai, WordPress Website Portfolio India, Shopify Store Portfolio India, Custom Coded Website Portfolio, Digital Marketing Portfolio Mumbai, Web Design Portfolio India, SEO Portfolio India, AEO Projects India, Lead Generation Portfolio India, Website Development Portfolio India, Kola Client Projects, Website Projects India, Kola Communications Work, Web Agency Portfolio Mumbai, E-commerce Website Portfolio India, WordPress Projects India, Shopify Projects India, Custom Website Projects India, Digital Agency Portfolio India, Kola Communications Clients, Brand Website Portfolio India, Website Design Case Studies India" />
        <meta property="og:title" content="Our Work | Kola Communications Project Portfolio" />
        <meta property="og:description" content="Kola Communications portfolio — 100+ WordPress, Shopify and custom coded websites for brands in India, UK, USA, UAE and Australia. Plus SEO, AEO and lead gen." />
        <meta property="og:url" content="https://kolacommunications.com/projects" />
        <meta property="og:image" content="https://kolacommunications.com/KolaFavicon.jpg" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://kolacommunications.com/projects" />
      </Helmet>
      <CustomCursor />

      <main>
        {/* ═══════════════ HEADER ═══════════════ */}
        <PageHero
          chip="Our work"
          title={
            <>
              Projects <Hi>we're proud of.</Hi>
            </>
          }
        />

        {/* ═══════════════ FILTERS ═══════════════ */}
        <section id="projects-display" aria-label="Project filters" className="scroll-mt-28 pb-6 md:pb-8">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-3"
            >
              {/* Category / Tag Switcher */}
              <FilterModeTabs mode={filterMode} onSwitch={handleModeSwitch} />

              {/* Filter pills */}
              <div className="w-full min-w-0">
                {filterMode === "category" ? (
                  <FilterBar
                    items={categories}
                    activeSlug={activeCategorySlug}
                    allLabel="All categories"
                    onSelect={handleCategorySelect}
                  />
                ) : (
                  <FilterBar
                    items={tags}
                    activeSlug={activeTagSlug}
                    allLabel="All tags"
                    onSelect={handleTagSelect}
                  />
                )}
              </div>

              <div className="flex min-h-[28px] max-w-full flex-wrap items-center justify-center gap-3">
                <AnimatePresence>
                  {activeFilterLabel && (
                    <ActiveFilterBadge label={activeFilterLabel} onClear={clearActiveFilter} />
                  )}
                </AnimatePresence>
                <ResultsCount
                  total={totalItems}
                  loading={loading}
                  filterLabel={activeFilterLabel}
                />
              </div>
            </motion.div>
          </Container>
        </section>

        {/* ═══════════════ GRID ═══════════════ */}
        <section aria-label="Projects" className="pb-10 md:pb-14">
          <Container>
            <AnimatePresence mode="wait">
              <motion.div
                key={gridKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {loading ? (
                  <div className={GRID} aria-busy="true" aria-label="Loading projects">
                    {Array.from({ length: PER_PAGE }).map((_, i) => (
                      <SkeletonCard key={i} index={i} />
                    ))}
                  </div>
                ) : projects.length === 0 && (activeCategorySlug || activeTagSlug) ? (
                  <div className={GRID}>
                    <EmptyState
                      filterLabel={activeFilterLabel ?? "selected filter"}
                      onClear={clearActiveFilter}
                    />
                  </div>
                ) : (
                  <div className={GRID}>
                    {projects.map((project, i) => (
                      <ProjectCardSubgrid
                        key={project.slug}
                        project={project}
                        index={i}
                        onCategoryClick={handleCategorySelect}
                        onTagClick={handleTagSelect}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
          </Container>
        </section>

        <ProjectCTA />
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ProjectDisplay;
