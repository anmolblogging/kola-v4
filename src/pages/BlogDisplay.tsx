import { useState, useEffect, useCallback, useRef, memo } from "react";
import { useSearchParams, useNavigate, useParams, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Helmet } from "react-helmet-async";
import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import { Arrow, CtaPanel, Hi, PageHero, Section, btn } from "@/components/home/ui";
import { setCachedSlugType } from "./SlugResolver";

const WP_API_BASE = "https://cms.kolacommunications.com/wp-json/wp/v2";
const PER_PAGE = 6;

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */

export interface WPTaxonomyItem {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface PostTaxonomyItem {
  id?: number;
  name: string;
  slug: string;
  taxonomy?: string;
}

interface AioseoSchema {
  "@graph"?: Array<{
    "@type": string;
    articleSection?: string;
    image?: { url: string };
    [key: string]: unknown;
  }>;
  [key: string]: unknown;
}

interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content?: { rendered: string };
  date: string;
  featured_media: number;
  categories: number[];
  tags?: number[];
  aioseo_head_json?: {
    title?: string;
    description?: string;
    schema?: AioseoSchema;
    [key: string]: unknown;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string; taxonomy: string }>>;
  };
}

interface NormalizedPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  formattedDate: string;
  img: string;
  imgAlt: string;
  categories: PostTaxonomyItem[];
  tags: PostTaxonomyItem[];
  allTerms: PostTaxonomyItem[];
  articleTags: string[];
}

interface FetchState {
  posts: NormalizedPost[];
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

const stripHtml = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

const formatDate = (iso: string): string => {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short", day: "numeric", year: "numeric",
    }).format(new Date(iso));
  } catch { return iso; }
};

const getSchemaImageUrl = (schema?: AioseoSchema): string => {
  if (!schema?.["@graph"]) return "";
  for (const node of schema["@graph"]) {
    if (
      (node["@type"] === "NewsArticle" || node["@type"] === "Article") &&
      node.image &&
      typeof (node.image as { url?: string }).url === "string"
    ) return (node.image as { url: string }).url;
  }
  return "";
};

const getArticleTagsFromSchema = (schema?: AioseoSchema): string[] => {
  if (!schema?.["@graph"]) return [];
  const article = schema["@graph"].find(
    (n) => n["@type"] === "NewsArticle" || n["@type"] === "Article"
  );
  if (!article?.articleSection) return [];
  return (article.articleSection as string)
    .split(",")
    .map((t) => decodeHtmlEntities(t.trim()))
    .filter(Boolean);
};

const normalizePost = (p: WPPost): NormalizedPost => {
  if (p.slug) {
    setCachedSlugType(p.slug, "blog");
  }
  const img =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    getSchemaImageUrl(p.aioseo_head_json?.schema) ??
    "/placeholder.jpg";
  const imgAlt =
    p._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ??
    decodeHtmlEntities(p.title.rendered);

  const categories: PostTaxonomyItem[] = [];
  const tags: PostTaxonomyItem[] = [];
  const seenSlugs = new Set<string>();

  if (Array.isArray(p._embedded?.["wp:term"])) {
    p._embedded["wp:term"].forEach((group) => {
      if (Array.isArray(group)) {
        group.forEach((term) => {
          if (term?.name) {
            const decodedName = decodeHtmlEntities(term.name);
            const slug = term.slug || decodedName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const item: PostTaxonomyItem = {
              id: term.id,
              name: decodedName,
              slug,
              taxonomy: term.taxonomy,
            };
            if (term.taxonomy === "category") {
              categories.push(item);
            } else if (term.taxonomy === "post_tag") {
              tags.push(item);
            } else {
              tags.push(item);
            }
          }
        });
      }
    });
  }

  const articleTags = getArticleTagsFromSchema(p.aioseo_head_json?.schema);
  if (tags.length === 0 && articleTags.length > 0) {
    articleTags.forEach((t) => {
      const decoded = decodeHtmlEntities(t);
      tags.push({
        name: decoded,
        slug: decoded.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        taxonomy: "post_tag",
      });
    });
  }

  const allTerms: PostTaxonomyItem[] = [];
  [...categories, ...tags].forEach((t) => {
    if (!seenSlugs.has(t.slug)) {
      seenSlugs.add(t.slug);
      allTerms.push(t);
    }
  });

  const excerpt = decodeHtmlEntities(stripHtml(p.excerpt.rendered));

  return {
    id: p.id,
    slug: p.slug,
    title: decodeHtmlEntities(p.title.rendered),
    excerpt,
    date: p.date,
    formattedDate: formatDate(p.date),
    img,
    imgAlt,
    categories,
    tags,
    allTerms,
    articleTags,
  };
};

/* ══════════════════════════════════════════
   HOOKS
══════════════════════════════════════════ */

const useCategories = () => {
  const [categories, setCategories] = useState<WPTaxonomyItem[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/categories?per_page=100&hide_empty=true`)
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

const useTags = () => {
  const [tags, setTags] = useState<WPTaxonomyItem[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/tags?per_page=100&hide_empty=true`)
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

const usePosts = (
  page: number,
  categoryId: number | null,
  categorySlug: string | null,
  tagId: number | null,
  tagSlug: string | null
): FetchState => {
  const [state, setState] = useState<FetchState>(() => {
    if (
      typeof window !== "undefined" &&
      (window as any).__INITIAL_DATA__?.blogs &&
      page === 1 &&
      !categoryId &&
      !tagId &&
      !categorySlug &&
      !tagSlug
    ) {
      return {
        posts: (window as any).__INITIAL_DATA__.blogs.posts,
        loading: false,
        totalPages: (window as any).__INITIAL_DATA__.blogs.totalPages,
        totalItems: (window as any).__INITIAL_DATA__.blogs.totalItems,
      };
    }
    return { posts: [], loading: true, totalPages: 1, totalItems: 0 };
  });

  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true }));

    if (categoryId) {
      fetch(`${WP_API_BASE}/posts?per_page=${PER_PAGE}&page=${page}&categories=${categoryId}&_embed=1&orderby=date&order=desc`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const totalPages = Number(r.headers.get("X-WP-TotalPages") ?? 1);
          const totalItems = Number(r.headers.get("X-WP-Total") ?? 0);
          const data: WPPost[] = await r.json();
          if (!cancelled)
            setState({ posts: data.map(normalizePost), loading: false, totalPages, totalItems });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    } else if (tagId) {
      fetch(`${WP_API_BASE}/posts?per_page=${PER_PAGE}&page=${page}&tags=${tagId}&_embed=1&orderby=date&order=desc`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const totalPages = Number(r.headers.get("X-WP-TotalPages") ?? 1);
          const totalItems = Number(r.headers.get("X-WP-Total") ?? 0);
          const data: WPPost[] = await r.json();
          if (!cancelled)
            setState({ posts: data.map(normalizePost), loading: false, totalPages, totalItems });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    } else if (categorySlug || tagSlug) {
      fetch(`${WP_API_BASE}/posts?per_page=100&_embed=1&orderby=date&order=desc`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const data: WPPost[] = await r.json();
          if (cancelled) return;
          const normalized = data.map(normalizePost);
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
                p.articleTags.some((t) => t.toLowerCase() === tagSlug.toLowerCase())
              );
            }
            return true;
          });
          const totalItems = filtered.length;
          const totalPages = Math.max(1, Math.ceil(totalItems / PER_PAGE));
          const safePage = Math.min(page, totalPages);
          const start = (safePage - 1) * PER_PAGE;
          setState({
            posts: filtered.slice(start, start + PER_PAGE),
            loading: false,
            totalPages,
            totalItems,
          });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    } else {
      fetch(`${WP_API_BASE}/posts?per_page=${PER_PAGE}&page=${page}&_embed=1&orderby=date&order=desc`)
        .then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const totalPages = Number(r.headers.get("X-WP-TotalPages") ?? 1);
          const totalItems = Number(r.headers.get("X-WP-Total") ?? 0);
          const data: WPPost[] = await r.json();
          if (!cancelled)
            setState({ posts: data.map(normalizePost), loading: false, totalPages, totalItems });
        })
        .catch(() => { if (!cancelled) setState((s) => ({ ...s, loading: false })); });
    }

    return () => { cancelled = true; };
  }, [page, categoryId, categorySlug, tagId, tagSlug]);

  return state;
};

/* ══════════════════════════════════════════
   ARTICLE ITEM (open media item, no card)
══════════════════════════════════════════ */

interface BlogCardProps {
  post: NormalizedPost;
  index: number;
  featured?: boolean;
  onCategoryClick: (item: PostTaxonomyItem) => void;
  onTagClick?: (item: PostTaxonomyItem) => void;
}

const BlogCard = memo(({ post, index, featured = false, onCategoryClick }: BlogCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: featured ? 0 : (index % 3) * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article
        className={`group relative flex h-full flex-col ${
          featured ? "lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14" : ""
        }`}
      >
        {/* Image */}
        <div className="r-14 relative aspect-[16/10] overflow-hidden bg-foreground/[0.06]">
          <img
            src={post.img}
            alt={post.imgAlt}
            loading={featured ? "eager" : "lazy"}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {/* Text sits directly on the band */}
        <div className={`flex flex-1 flex-col pt-5 ${featured ? "lg:pt-0" : ""}`}>
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-foreground/55">
            {featured && <span className="font-semibold uppercase tracking-[0.1em] text-foreground">Latest</span>}
            {post.categories.slice(0, featured ? 2 : 1).map((cat) => (
              <button
                key={`cat-${cat.slug || cat.name}`}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onCategoryClick(cat);
                }}
                className="relative z-10 max-w-[60%] truncate font-medium text-kola underline-offset-4 hover:underline"
              >
                {cat.name}
              </button>
            ))}
            <span className="h-3 w-px shrink-0 bg-foreground/20" aria-hidden="true" />
            <time dateTime={post.date} className="shrink-0">
              {post.formattedDate}
            </time>
          </div>
          <h3
            className={`mt-3 font-display font-medium line-clamp-3 transition-colors duration-300 group-hover:text-[hsl(var(--kola))] ${
              featured
                ? "text-[clamp(1.6rem,3.2vw,2.5rem)] leading-[1.1] tracking-[-0.04em]"
                : "text-[21px] leading-[1.25] tracking-[-0.025em]"
            }`}
          >
            {/* Stretched link: the whole item opens the article */}
            <Link to={`/${post.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {post.title}
            </Link>
          </h3>
          {post.excerpt && (
            <p
              className={`text-foreground/65 ${
                featured ? "mt-4 text-[16px] leading-[26px] line-clamp-3" : "mt-2.5 text-[15px] leading-[24px] line-clamp-2"
              }`}
            >
              {post.excerpt}
            </p>
          )}
          <span
            aria-hidden="true"
            className={`inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground ${
              featured ? "mt-auto pt-6 lg:mt-0 lg:pt-7" : "mt-auto pt-5"
            }`}
          >
            Read article
            <Arrow />
          </span>
        </div>
      </article>
    </motion.div>
  );
});

const GRID = "grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3";
const FEATURED_WRAP = "mb-14 border-b border-foreground/[0.12] pb-14";

const SkeletonCard = memo(({ index, featured = false }: { index: number; featured?: boolean }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: index * 0.05, duration: 0.3 }}
    className={`animate-pulse ${featured ? "lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-14" : ""}`}
    aria-hidden="true"
  >
    <div className="r-14 aspect-[16/10] bg-foreground/[0.06]" />
    <div className={featured ? "lg:pt-0" : ""}>
      <div className="mt-5 h-4 w-32 bg-foreground/[0.06]" />
      <div className={`mt-4 w-5/6 bg-foreground/[0.06] ${featured ? "h-8" : "h-6"}`} />
      <div className={`mt-2 w-2/3 bg-foreground/[0.06] ${featured ? "h-8" : "h-6"}`} />
      <div className="mt-4 h-4 w-full bg-foreground/[0.05]" />
      <div className="mt-6 h-4 w-24 bg-foreground/[0.06]" />
    </div>
  </motion.div>
));

/* ══════════════════════════════════════════
   FILTER TABS & BARS
══════════════════════════════════════════ */

type FilterMode = "category" | "tag";

/* Plain text toggle with an underline on the active side */
const FilterModeTabs = memo(({ mode, onSwitch }: { mode: FilterMode; onSwitch: (m: FilterMode) => void }) => (
  <div role="group" aria-label="Filter by" className="flex items-center gap-6">
    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/50">Browse by</span>
    {(["category", "tag"] as FilterMode[]).map((m) => (
      <button
        key={m}
        type="button"
        aria-pressed={mode === m}
        onClick={() => onSwitch(m)}
        className={`border-b pb-1 text-[15px] font-medium transition-colors duration-200 ${
          mode === m ? "border-foreground text-foreground" : "border-transparent text-foreground/50 hover:text-foreground"
        }`}
      >
        {m === "category" ? "Categories" : "Tags"}
      </button>
    ))}
  </div>
));

interface TaxonomyFilterBarProps {
  items: WPTaxonomyItem[];
  activeId: number | null;
  activeSlug: string | null;
  onSelect: (item: WPTaxonomyItem | null) => void;
}

const pill = (active: boolean) =>
  `r-20 inline-flex h-9 shrink-0 items-center whitespace-nowrap px-4 text-[14px] font-medium transition-colors duration-200 ${
    active ? "bg-kola text-white" : "border border-foreground/15 text-foreground/70 hover:border-foreground hover:text-foreground"
  }`;

/* One row of pills: scrolls sideways on phones, wraps on larger screens */
const FilterBar = memo(({ items, activeId, activeSlug, onSelect }: TaxonomyFilterBarProps) => {
  if (!items.length) return null;
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
      <button type="button" aria-pressed={!activeId && !activeSlug} onClick={() => onSelect(null)} className={pill(!activeId && !activeSlug)}>
        All
      </button>
      {items.map((item) => {
        const isActive = !!((activeId && item.id === activeId) || (activeSlug && item.slug.toLowerCase() === activeSlug.toLowerCase()));
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(isActive ? null : item)}
            className={pill(isActive)}
          >
            {item.name}
          </button>
        );
      })}
    </div>
  );
});

const ActiveFilterBadge = memo(({ name, onClear }: { name: string; onClear: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: -4 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -4 }}
    transition={{ duration: 0.2 }}
    className="inline-flex max-w-full items-center gap-1.5 text-[13px] font-medium text-kola"
  >
    <span className="truncate">{name}</span>
    <button
      type="button"
      onClick={onClear}
      className="keep-round flex h-5 w-5 shrink-0 items-center justify-center transition-colors hover:bg-[hsl(var(--kola))] hover:text-white"
      aria-label="Remove filter"
    >
      <X size={12} strokeWidth={2} />
    </button>
  </motion.div>
));

const ResultsCount = memo(({ total, loading, label }: {
  total: number; loading: boolean; label: string | null;
}) => {
  if (loading) return null;
  return (
    <motion.p key={`${total}-${label}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="text-[13px] text-foreground/55">
      {total} {total === 1 ? "article" : "articles"}
      {label ? ` in "${label}"` : ""}
    </motion.p>
  );
});

const PaginationBtn = memo(({ onClick, disabled, active, label, children }: {
  onClick: () => void; disabled?: boolean; active?: boolean; label?: string; children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    aria-current={active ? "page" : undefined}
    className={`r-20 inline-flex h-10 min-w-10 items-center justify-center px-3 text-[14px] font-medium transition-colors duration-150 ${
      active ? "bg-kola text-white" : "border border-foreground/15 text-foreground/70 hover:border-foreground hover:text-foreground"
    } disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-foreground/15 disabled:hover:text-foreground/70`}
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
      aria-label="Pagination"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mt-14 flex flex-wrap items-center justify-center gap-1.5 border-t border-foreground/[0.12] pt-8 md:mt-20 md:gap-2"
    >
      <PaginationBtn onClick={() => onPageChange(page - 1)} disabled={page === 1} label="Previous page">
        <ChevronLeft size={16} />
      </PaginationBtn>
      {getPages().map((p, i) =>
        p === "…" ? (
          <span key={`e-${i}`} className="w-6 text-center text-[14px] text-foreground/40">…</span>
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

const EmptyState = memo(({ label, onClear }: { label: string; onClear: () => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="flex flex-col items-start gap-5 border-y border-foreground/[0.12] py-16"
  >
    <p className="font-display text-[clamp(1.4rem,2.6vw,2rem)] font-medium tracking-[-0.03em]">
      No articles in "{label}"
    </p>
    <button type="button" onClick={onClear} className={btn.outline}>
      <X size={16} /> Clear filter
    </button>
  </motion.div>
));

/* ══════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════ */

const BlogDisplay = () => {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isCategoryRoute = location.pathname.startsWith("/category");
  const isTagRoute = location.pathname.startsWith("/tag");

  const categoryParam = searchParams.get("category");
  const tagParam = searchParams.get("tag");
  const pageParam = Math.max(1, Number(searchParams.get("page") ?? 1));

  const categories = useCategories();
  const tags = useTags();

  const [filterMode, setFilterMode] = useState<FilterMode>(() =>
    isTagRoute || tagParam ? "tag" : "category"
  );

  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [activeCategorySlug, setActiveCategorySlug] = useState<string | null>(categoryParam);
  const [activeTagId, setActiveTagId] = useState<number | null>(null);
  const [activeTagSlug, setActiveTagSlug] = useState<string | null>(tagParam);
  const [page, setPage] = useState(pageParam);

  useEffect(() => {
    if (isCategoryRoute && routeSlug) {
      setFilterMode("category");
      setActiveCategorySlug(routeSlug);
      setActiveTagSlug(null);
      setActiveTagId(null);
      const found = categories.find((c) => c.slug.toLowerCase() === routeSlug.toLowerCase());
      if (found) {
        setActiveCategoryId(found.id);
      } else {
        fetch(`${WP_API_BASE}/categories?slug=${encodeURIComponent(routeSlug)}`)
          .then((r) => r.json() as Promise<WPTaxonomyItem[]>)
          .then((data) => {
            if (data && data.length > 0) setActiveCategoryId(data[0].id);
          })
          .catch(() => {});
      }
    } else if (isTagRoute && routeSlug) {
      setFilterMode("tag");
      setActiveTagSlug(routeSlug);
      setActiveCategorySlug(null);
      setActiveCategoryId(null);
      const found = tags.find((t) => t.slug.toLowerCase() === routeSlug.toLowerCase());
      if (found) {
        setActiveTagId(found.id);
      } else {
        fetch(`${WP_API_BASE}/tags?slug=${encodeURIComponent(routeSlug)}`)
          .then((r) => r.json() as Promise<WPTaxonomyItem[]>)
          .then((data) => {
            if (data && data.length > 0) setActiveTagId(data[0].id);
          })
          .catch(() => {});
      }
    } else {
      if (categoryParam) {
        setFilterMode("category");
        setActiveCategorySlug(categoryParam);
        setActiveTagSlug(null);
        setActiveTagId(null);
        const found = categories.find((c) => c.slug.toLowerCase() === categoryParam.toLowerCase() || String(c.id) === categoryParam);
        setActiveCategoryId(found ? found.id : null);
      } else if (tagParam) {
        setFilterMode("tag");
        setActiveTagSlug(tagParam);
        setActiveCategorySlug(null);
        setActiveCategoryId(null);
        const found = tags.find((t) => t.slug.toLowerCase() === tagParam.toLowerCase() || String(t.id) === tagParam);
        setActiveTagId(found ? found.id : null);
      } else {
        setActiveCategoryId(null);
        setActiveCategorySlug(null);
        setActiveTagId(null);
        setActiveTagSlug(null);
      }
    }
    setPage(pageParam);
  }, [isCategoryRoute, isTagRoute, routeSlug, categories, tags, categoryParam, tagParam, pageParam]);

  const { posts, loading, totalPages, totalItems } = usePosts(
    page,
    filterMode === "category" ? activeCategoryId : null,
    filterMode === "category" ? activeCategorySlug : null,
    filterMode === "tag" ? activeTagId : null,
    filterMode === "tag" ? activeTagSlug : null
  );

  const scrollToTop = useCallback(() => {
    setTimeout(() => document.getElementById("blog-display")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  }, []);

  const handleCategorySelect = useCallback((item: WPTaxonomyItem | null) => {
    if (item) {
      setActiveCategoryId(item.id);
      setActiveCategorySlug(item.slug);
      setPage(1);
      navigate(`/category/${item.slug}`);
    } else {
      setActiveCategoryId(null);
      setActiveCategorySlug(null);
      setPage(1);
      navigate("/blogs");
    }
    scrollToTop();
  }, [navigate, scrollToTop]);

  const handleTagSelect = useCallback((item: WPTaxonomyItem | null) => {
    if (item) {
      setActiveTagId(item.id);
      setActiveTagSlug(item.slug);
      setPage(1);
      navigate(`/tag/${item.slug}`);
    } else {
      setActiveTagId(null);
      setActiveTagSlug(null);
      setPage(1);
      navigate("/blogs");
    }
    scrollToTop();
  }, [navigate, scrollToTop]);

  const handleCardCategoryClick = useCallback((item: PostTaxonomyItem) => {
    setFilterMode("category");
    const matched = categories.find((c) => (item.id && c.id === item.id) || c.slug === item.slug);
    if (matched) {
      handleCategorySelect(matched);
    } else {
      navigate(`/category/${item.slug}`);
    }
  }, [categories, handleCategorySelect, navigate]);

  const handleCardTagClick = useCallback((item: PostTaxonomyItem) => {
    setFilterMode("tag");
    const matched = tags.find((t) => (item.id && t.id === item.id) || t.slug === item.slug);
    if (matched) {
      handleTagSelect(matched);
    } else {
      navigate(`/tag/${item.slug}`);
    }
  }, [tags, handleTagSelect, navigate]);

  const handleFilterModeSwitch = useCallback((m: FilterMode) => {
    setFilterMode(m);
    setActiveCategoryId(null);
    setActiveCategorySlug(null);
    setActiveTagId(null);
    setActiveTagSlug(null);
    setPage(1);
    navigate("/blogs");
    scrollToTop();
  }, [navigate, scrollToTop]);

  const handlePageChange = useCallback((p: number) => {
    setPage(p);
    const search = p > 1 ? `?page=${p}` : "";
    navigate(`${location.pathname}${search}`, { replace: true });
    scrollToTop();
  }, [location.pathname, navigate, scrollToTop]);

  const activeFilterLabel =
    filterMode === "category"
      ? (categories.find((c) => (activeCategoryId && c.id === activeCategoryId) || (activeCategorySlug && c.slug === activeCategorySlug))?.name ?? activeCategorySlug)
      : (tags.find((t) => (activeTagId && t.id === activeTagId) || (activeTagSlug && t.slug === activeTagSlug))?.name ?? activeTagSlug);

  const gridKey = `${filterMode}-${activeCategoryId ?? activeCategorySlug ?? "all"}-${activeTagId ?? activeTagSlug ?? "all"}-${page}`;

  const clearFilter = () => (filterMode === "tag" ? handleTagSelect(null) : handleCategorySelect(null));

  /* The newest article leads the unfiltered first page as a wide row */
  const showFeatured = page === 1 && !activeFilterLabel;
  const featuredPost = showFeatured && posts.length > 1 ? posts[0] : null;
  const gridPosts = featuredPost ? posts.slice(1) : posts;

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Digital Marketing Insights | Kola Communications Blog</title>
        <meta name="description" content="Kola Communications blog covers website development, SEO, AEO, WordPress, Shopify, social media, content writing and AI tools for businesses growing online." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://kolacommunications.com/blogs" />
      </Helmet>
      <CustomCursor />

      {/* ═══════ HEADER ═══════ */}
      <PageHero
        chip="Blog"
        title={
          <>
            Articles & <Hi>design insights.</Hi>
          </>
        }
      />

      {/* ═══════ FILTERS + GRID ═══════ */}
      <Section id="blog-display" label="Articles" tone="white" className="scroll-mt-20 !pt-10 md:!pt-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-5 border-b border-foreground/[0.12] pb-6 md:mb-14"
        >
          <FilterModeTabs mode={filterMode} onSwitch={handleFilterModeSwitch} />

          {filterMode === "category" ? (
            <FilterBar
              items={categories}
              activeId={activeCategoryId}
              activeSlug={activeCategorySlug}
              onSelect={handleCategorySelect}
            />
          ) : (
            <FilterBar
              items={tags}
              activeId={activeTagId}
              activeSlug={activeTagSlug}
              onSelect={handleTagSelect}
            />
          )}

          {/* Active filter + count */}
          <div className="flex min-h-[24px] flex-wrap items-center gap-3" aria-live="polite">
            <AnimatePresence>
              {activeFilterLabel && <ActiveFilterBadge name={activeFilterLabel} onClear={clearFilter} />}
            </AnimatePresence>
            <ResultsCount total={totalItems} loading={loading} label={activeFilterLabel} />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={gridKey}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {loading ? (
              <div aria-busy="true">
                {showFeatured && (
                  <div className={FEATURED_WRAP}>
                    <SkeletonCard index={0} featured />
                  </div>
                )}
                <div className={GRID}>
                  {Array.from({ length: showFeatured ? PER_PAGE - 1 : PER_PAGE }).map((_, i) => <SkeletonCard key={i} index={i} />)}
                </div>
              </div>
            ) : posts.length === 0 && activeFilterLabel ? (
              <EmptyState label={activeFilterLabel} onClear={clearFilter} />
            ) : (
              <>
                {featuredPost && (
                  <div className={FEATURED_WRAP}>
                    <BlogCard post={featuredPost} index={0} featured onCategoryClick={handleCardCategoryClick} />
                  </div>
                )}
                <div className={GRID}>
                  {gridPosts.map((post, i) => (
                    <BlogCard key={post.slug} post={post} index={i} onCategoryClick={handleCardCategoryClick} />
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
      </Section>

      <CtaPanel
        title="Let's build something worth finding."
        text="Tell us about your business, your goals and your timeline. We'll come back with a clear plan, not a sales pitch."
      >
        <Link to="/contact" className={btn.light}>
          Start your project
          <Arrow />
        </Link>
      </CtaPanel>

      <CTAFooter hideHeading />
    </div>
  );
};

export default BlogDisplay;
