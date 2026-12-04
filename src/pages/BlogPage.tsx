import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useRef, memo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ContactForm from "@/components/ContactForm";
import { Arrow, Container, CtaPanel, H2, Reveal, Section, TextLink, btn } from "@/components/home/ui";
import { setCachedSlugType } from "./SlugResolver";

const WP_API_BASE = "https://cms.kolacommunications.com/wp-json/wp/v2";

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */
interface AioseoSchema {
  "@context"?: string;
  "@graph"?: Array<{
    "@type": string;
    articleSection?: string;
    headline?: string;
    datePublished?: string;
    dateModified?: string;
    image?: { "@type": string; url: string; width: number; height: number };
    author?: { name?: string; [key: string]: unknown };
    [key: string]: unknown;
  }>;
  [key: string]: unknown;
}
interface AioseoHeadJson {
  title?: string;
  description?: string;
  canonical_url?: string;
  robots?: string;
  keywords?: string;
  schema?: AioseoSchema;
  "og:title"?: string;
  "og:description"?: string;
  "twitter:title"?: string;
  "twitter:description"?: string;
  "article:published_time"?: string;
  "article:modified_time"?: string;
  [key: string]: unknown;
}
interface WPPost {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string; protected: boolean };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  featured_media: number;
  categories: number[];
  aioseo_head_json?: AioseoHeadJson;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}
interface WPProject {
  id: number;
  slug: string;
  title: { rendered: string };
  aioseo_head_json?: { schema?: AioseoSchema };
  acf?: { hover_img?: string; tags?: string[] };
  date: string;
  _embedded?: { "wp:featuredmedia"?: Array<{ source_url: string }> };
}
interface NormalizedRelated {
  id: number;
  slug: string;
  title: string;
  img: string;
  formattedDate: string;
  categories: string[];
}
interface NormalizedProject {
  slug: string;
  title: string;
  img: string;
  formattedDate: string;
  category?: string;
  tags: string[];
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
    return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric" }).format(new Date(iso));
  } catch { return iso; }
};
const getSchemaImageUrl = (schema?: AioseoSchema): string => {
  if (!schema?.["@graph"]) return "";
  for (const node of schema["@graph"]) {
    if ((node["@type"] === "NewsArticle" || node["@type"] === "Article" || node["@type"] === "WebPage") && node.image)
      return (node.image as { url: string }).url ?? "";
  }
  return "";
};
const getSchemaArticleNode = (schema?: AioseoSchema) =>
  schema?.["@graph"]?.find((n) => n["@type"] === "NewsArticle" || n["@type"] === "Article" || n["@type"] === "WebPage");

const getArticleTags = (schema?: AioseoSchema, post?: WPPost): string[] => {
  const tagsSet = new Set<string>();
  const node = getSchemaArticleNode(schema);

  if (post?._embedded?.["wp:term"]) {
    post._embedded["wp:term"].flat().forEach((term: any) => {
      if (term.taxonomy === "post_tag" && term.name) {
        tagsSet.add(decodeHtmlEntities(term.name.trim()));
      }
    });
  }
  return Array.from(tagsSet);
};

const getProjectArticleSection = (p: WPProject): string => {
  const schema = p.aioseo_head_json?.schema as any;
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

const normalizeRelated = (p: WPPost): NormalizedRelated => {
  const img = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? getSchemaImageUrl(p.aioseo_head_json?.schema) ?? "/placeholder.jpg";
  const catTerms = p._embedded?.["wp:term"]?.[0]?.map((t) => decodeHtmlEntities(t.name)) ?? [];
  const tagTerms = p._embedded?.["wp:term"]?.[1]?.map((t) => decodeHtmlEntities(t.name)) ?? [];
  const schemaTags = getArticleTags(p.aioseo_head_json?.schema, p);
  const allTags = Array.from(new Set([...catTerms, ...schemaTags, ...tagTerms])).filter(Boolean).slice(0, 3);
  return { id: p.id, slug: p.slug, title: decodeHtmlEntities(p.title.rendered), img, formattedDate: formatDate(p.date), categories: allTags };
};

const normalizeProject = (p: WPProject): NormalizedProject => {
  const img = p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? getSchemaImageUrl(p.aioseo_head_json?.schema) ?? "/placeholder.jpg";
  const rawSection = getProjectArticleSection(p);
  const termTags = (p as any)._embedded?.["wp:term"]?.flat()?.map((t: any) => decodeHtmlEntities(t.name)) ?? [];
  const acfTags = p.acf?.tags?.map(decodeHtmlEntities) ?? [];
  const rawSectionTags = rawSection ? rawSection.split(",").map((t) => decodeHtmlEntities(t.trim())).filter(Boolean) : [];
  const allTerms = (p as any)._embedded?.["wp:term"]?.flat() || [];
  const termCategories = allTerms.filter((t: any) => t?.taxonomy === "project-category" && t?.name).map((t: any) => decodeHtmlEntities(t.name));
  const category = termCategories.length > 0 ? termCategories[0] : (rawSectionTags.length > 0 ? rawSectionTags[0] : undefined);
  const allTags = Array.from(new Set([...rawSectionTags, ...termTags, ...acfTags])).filter(Boolean).slice(0, 3);
  return { slug: p.slug, title: decodeHtmlEntities(p.title.rendered), img, formattedDate: formatDate(p.date), category, tags: allTags };
};

/* ══════════════════════════════════════════
   SEO HOOK
══════════════════════════════════════════ */
const upsertMeta = (sel: string, attrKey: string, attrVal: string, content: string) => {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attrKey, attrVal); document.head.appendChild(el); }
  el.setAttribute("content", content);
};
const upsertCanonical = (href: string) => {
  if (!href) return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) { el = document.createElement("link"); el.rel = "canonical"; document.head.appendChild(el); }
  el.href = href;
};
const upsertJsonLd = (data: object, id: string) => {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) { el = document.createElement("script"); el.id = id; el.type = "application/ld+json"; document.head.appendChild(el); }
  el.textContent = JSON.stringify(data);
};
const useBlogSEO = (post: WPPost | null, img: string, plainDesc: string) => {
  useEffect(() => {
    if (!post) return;
    const seo = post.aioseo_head_json;
    const articleNode = getSchemaArticleNode(seo?.schema);
    const metaTitle    = seo?.title ?? decodeHtmlEntities(post.title.rendered);
    const metaDesc     = seo?.description ?? plainDesc;
    const ogImage      = getSchemaImageUrl(seo?.schema) || img;
    const publishedTime = (seo?.["article:published_time"] as string) ?? post.date;
    const modifiedTime  = (seo?.["article:modified_time"] as string) ?? post.modified;
    const articleSection = articleNode?.articleSection
      ? decodeHtmlEntities(articleNode.articleSection as string)
      : "";

    // ── CANONICAL FIX ──────────────────────────────────────────────────
    // 1. Never use a canonical that points to the CMS subdomain
    // 2. Always fall back to the real public URL if AIOSEO hasn't set one
    const rawCanonical = seo?.canonical_url ?? "";
    const canonical =
      rawCanonical && !rawCanonical.includes("cms.kolacommunications.com")
        ? rawCanonical
        : `https://kolacommunications.com/${post.slug}`;
    // ──────────────────────────────────────────────────────────────────

    const prevTitle = document.title;
    document.title = metaTitle;

    upsertMeta('meta[name="description"]',  "name", "description", metaDesc);
    upsertMeta('meta[name="keywords"]',     "name", "keywords",    seo?.keywords ?? "");
    upsertMeta('meta[name="robots"]',       "name", "robots",      "index, follow");
    upsertCanonical(canonical);

    upsertMeta('meta[property="og:type"]',               "property", "og:type",               "article");
    upsertMeta('meta[property="og:title"]',              "property", "og:title",               decodeHtmlEntities((seo?.["og:title"] as string) ?? metaTitle));
    upsertMeta('meta[property="og:description"]',        "property", "og:description",         decodeHtmlEntities((seo?.["og:description"] as string) ?? metaDesc));
    upsertMeta('meta[property="og:image"]',              "property", "og:image",               ogImage);
    upsertMeta('meta[property="og:url"]',                "property", "og:url",                 canonical);
    upsertMeta('meta[property="article:published_time"]',"property", "article:published_time", publishedTime);
    upsertMeta('meta[property="article:modified_time"]', "property", "article:modified_time",  modifiedTime);
    upsertMeta('meta[property="article:section"]',       "property", "article:section",        articleSection);

    upsertMeta('meta[name="twitter:card"]',        "name", "twitter:card",        "summary_large_image");
    upsertMeta('meta[name="twitter:title"]',       "name", "twitter:title",       decodeHtmlEntities((seo?.["twitter:title"] as string) ?? metaTitle));
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", decodeHtmlEntities((seo?.["twitter:description"] as string) ?? metaDesc));
    upsertMeta('meta[name="twitter:image"]',       "name", "twitter:image",       ogImage);

    if (seo?.schema) upsertJsonLd(seo.schema, "kola-blog-jsonld");

    return () => {
      document.title = prevTitle;
      document.getElementById("kola-blog-jsonld")?.remove();
    };
  }, [post, img, plainDesc]);
};

/* ══════════════════════════════════════════
   READING PROGRESS BAR
══════════════════════════════════════════ */
const ReadingProgressBar = () => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-black/[0.05]" aria-hidden="true">
      <div className="h-full bg-kola transition-[width] duration-100" style={{ width: `${progress}%` }} />
    </div>
  );
};

/* ══════════════════════════════════════════
   LOADING SKELETON
══════════════════════════════════════════ */
const BlogPageSkeleton = () => (
  <div className="min-h-screen animate-pulse bg-white" aria-busy="true">
    <Container className="pt-36 md:pt-44 pb-20">
      <div className="max-w-[920px]">
        <div className="h-4 w-28 bg-foreground/[0.06]" />
        <div className="mt-8 h-10 w-full bg-foreground/[0.06] md:h-14" />
        <div className="mt-3 h-10 w-2/3 bg-foreground/[0.05] md:h-14" />
        <div className="mt-7 h-4 w-40 bg-foreground/[0.05]" />
      </div>
      <div className="r-14 mt-10 aspect-[16/10] w-full bg-foreground/[0.05] md:mt-14 md:aspect-[2/1]" />
      <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <div className="max-w-[760px] space-y-4">
          {[100, 95, 88, 100, 92, 60, 100, 84, 96, 40].map((w, i) => (
            <div key={i} className="h-4 bg-foreground/[0.05]" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="hidden border-l border-foreground/[0.12] pl-10 lg:block">
          <div className="h-3 w-24 bg-foreground/[0.06]" />
          {[0, 1, 2].map((i) => (
            <div key={i} className="mt-5 flex items-center gap-4">
              <div className="r-12 h-[72px] w-[72px] shrink-0 bg-foreground/[0.05]" />
              <div className="h-4 flex-1 bg-foreground/[0.05]" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  </div>
);

/* ══════════════════════════════════════════
   PROJECT ROW (open sidebar column)
══════════════════════════════════════════ */
const ProjectSidebarCard = memo(({ project, index }: { project: NormalizedProject; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    className="min-w-0"
  >
    <Link to={`/project/${project.slug}`} className="group flex items-center gap-4 py-4 sm:py-0 lg:py-4">
      <div className="r-12 relative h-[72px] w-[72px] shrink-0 overflow-hidden bg-foreground/[0.06]">
        <img
          src={project.img}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          loading="lazy"
        />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display text-[16px] font-medium leading-snug tracking-[-0.015em] transition-colors duration-200 group-hover:text-[hsl(var(--kola))]">
          {project.title}
        </p>
        {project.category && (
          <span className="mt-1 block truncate text-[13px] text-foreground/55">{project.category}</span>
        )}
      </div>
    </Link>
  </motion.div>
));

/* ══════════════════════════════════════════
   RELATED ARTICLE (same open media item as the blog listing)
══════════════════════════════════════════ */
const RelatedCard = memo(({ post, index }: { post: NormalizedRelated; index: number }) => (
  <Reveal delay={(index % 3) * 0.08} className="h-full">
    <Link to={`/${post.slug}`} className="group flex h-full flex-col">
      <div className="r-14 relative aspect-[16/10] overflow-hidden bg-foreground/[0.06]">
        <img
          src={post.img}
          alt={post.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="flex items-center gap-2.5 text-[13px] text-foreground/55">
          {post.categories[0] && (
            <>
              <span className="max-w-[60%] truncate font-medium text-kola">{post.categories[0]}</span>
              <span className="h-3 w-px shrink-0 bg-foreground/20" aria-hidden="true" />
            </>
          )}
          <span className="shrink-0">{post.formattedDate}</span>
        </p>
        <h3 className="mt-3 font-display text-[21px] font-medium leading-[1.25] tracking-[-0.025em] line-clamp-3 transition-colors duration-300 group-hover:text-[hsl(var(--kola))]">
          {post.title}
        </h3>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-foreground">
          Read article
          <Arrow />
        </span>
      </div>
    </Link>
  </Reveal>
));

/* Typography for the article HTML that comes from WordPress */
const ARTICLE_STYLES = `
  blog-content min-w-0 break-words
  text-[17px] md:text-[18px] leading-[1.75] text-foreground/80
  [&>*:first-child]:mt-0
  [&_h1]:font-display [&_h1]:text-[clamp(1.85rem,3.4vw,2.5rem)] [&_h1]:font-medium [&_h1]:text-foreground [&_h1]:leading-[1.12] [&_h1]:tracking-[-0.035em] [&_h1]:mt-16 [&_h1]:mb-5
  [&_h2]:font-display [&_h2]:text-[clamp(1.6rem,3vw,2.125rem)] [&_h2]:font-medium [&_h2]:text-foreground [&_h2]:leading-[1.15] [&_h2]:tracking-[-0.035em] [&_h2]:mt-14 md:[&_h2]:mt-16 [&_h2]:mb-5
  [&_h3]:font-display [&_h3]:text-[clamp(1.3rem,2.3vw,1.5rem)] [&_h3]:font-medium [&_h3]:text-foreground [&_h3]:leading-[1.25] [&_h3]:tracking-[-0.025em] [&_h3]:mt-11 [&_h3]:mb-3.5
  [&_h4]:font-display [&_h4]:text-[19px] [&_h4]:font-medium [&_h4]:text-foreground [&_h4]:leading-snug [&_h4]:tracking-[-0.02em] [&_h4]:mt-9 [&_h4]:mb-2.5
  [&_p]:mb-6 [&_p:last-child]:mb-0
  [&_a]:text-[hsl(var(--kola))] [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-[hsl(var(--kola)/0.35)] [&_a]:decoration-1 [&_a:hover]:decoration-[hsl(var(--kola))] [&_a]:break-words
  [&_strong]:text-foreground [&_strong]:font-semibold
  [&_em]:italic
  [&_blockquote]:border-l-2 [&_blockquote]:border-[hsl(var(--kola))] [&_blockquote]:pl-6 [&_blockquote]:py-1 [&_blockquote]:my-10 [&_blockquote]:text-[1.1em] [&_blockquote]:leading-[1.6] [&_blockquote]:text-foreground
  [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:my-6 [&_ul]:space-y-2.5
  [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:my-6 [&_ol]:space-y-2.5
  [&_li]:pl-1 [&_li::marker]:text-[hsl(var(--kola))]
  [&_li_ul]:my-2.5 [&_li_ol]:my-2.5
  [&_img]:rounded-[14px] [&_img]:max-w-full [&_img]:h-auto [&_img]:my-10 [&_img]:mx-auto [&_img]:block
  [&_figure]:my-10 [&_figure]:max-w-full [&_figure_img]:my-0
  [&_figcaption]:text-[13px] [&_figcaption]:leading-[20px] [&_figcaption]:text-foreground/55 [&_figcaption]:mt-3
  [&_iframe]:max-w-full [&_iframe]:rounded-[14px] [&_video]:max-w-full [&_video]:rounded-[14px]
  [&_hr]:border-foreground/[0.12] [&_hr]:my-12
  [&_pre]:bg-[#0d0d14] [&_pre]:text-white/90 [&_pre]:rounded-[14px] [&_pre]:p-5 [&_pre]:overflow-x-auto [&_pre]:my-10 [&_pre]:text-[14px] [&_pre]:leading-[1.6]
  [&_code]:bg-foreground/[0.06] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-[6px] [&_code]:text-[0.88em]
  [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-[inherit]
  [&_table]:block [&_table]:w-full [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:my-10 [&_table]:text-[15px] [&_table]:leading-[1.55] [&_table]:border-collapse
  [&_figure_table]:my-0
  [&_th]:text-left [&_th]:px-3.5 [&_th]:py-3 [&_th]:border-b [&_th]:border-foreground/30 [&_th]:font-semibold [&_th]:text-foreground [&_th]:min-w-[130px]
  [&_td]:px-3.5 [&_td]:py-3 [&_td]:border-b [&_td]:border-foreground/[0.12] [&_td]:align-top [&_td]:min-w-[130px]
`;

/* ══════════════════════════════════════════
   BLOG PAGE  ←  default export
══════════════════════════════════════════ */
const BlogPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<WPPost | null>(() => {
    if (typeof window !== "undefined" && (window as any).__INITIAL_DATA__?.post?.slug === slug) {
      return (window as any).__INITIAL_DATA__.post;
    }
    return null;
  });
  const [related, setRelated] = useState<NormalizedRelated[]>([]);
  const [sidebarProjects, setSidebarProjects] = useState<NormalizedProject[]>([]);
  const [loading, setLoading] = useState(() => {
    if (typeof window !== "undefined" && (window as any).__INITIAL_DATA__?.post?.slug === slug) {
      return false;
    }
    return true;
  });
  const [notFound, setNotFound] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const heroRef    = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null); // ← SmartFrame fix

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imgY     = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const featuredImg =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    getSchemaImageUrl(post?.aioseo_head_json?.schema) ??
    "/placeholder.jpg";
  const altText   = post?._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ?? (post ? decodeHtmlEntities(post.title.rendered) : "");
  const plainDesc = post ? decodeHtmlEntities(stripHtml(post.excerpt.rendered)).slice(0, 160) : "";

  useBlogSEO(post, featuredImg, plainDesc);

  // ── Re-execute <script> tags injected via dangerouslySetInnerHTML ──
  // Browsers intentionally don't run scripts set via innerHTML / dangerouslySetInnerHTML.
  // This effect clones every <script> found in the rendered content and appends it to
  // <body> so the browser executes it — required for SmartFrame and any other
  // third-party embed scripts stored in WordPress post content.
  useEffect(() => {
    if (!contentRef.current || !post) return;

    const addedScripts: HTMLScriptElement[] = [];
    const loadedSrcs = new Set<string>(); // deduplicate by src

    const scriptEls = contentRef.current.querySelectorAll("script");

    scriptEls.forEach((originalScript) => {
      const newScript = document.createElement("script");

      // Copy every attribute (async, src, type, data-*, etc.)
      Array.from(originalScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      // Copy inline script body if present
      if (originalScript.textContent) {
        newScript.textContent = originalScript.textContent;
      }

      // Skip duplicate external scripts (SmartFrame's embed.js appears twice in content)
      const src = newScript.getAttribute("src");
      if (src) {
        if (loadedSrcs.has(src)) return;
        loadedSrcs.add(src);
      }

      document.body.appendChild(newScript);
      addedScripts.push(newScript);
    });

    // After SmartFrame's embed.js loads it registers the custom element automatically.
    // If the <smartframe-embed> elements were already parsed before the script loaded,
    // nudge SmartFrame's init function (if exposed) as a safety net.
    const reinitTimeout = setTimeout(() => {
      const win = window as Window & {
        SmartFrame?: { init?: () => void };
      };
      if (typeof win.SmartFrame?.init === "function") {
        win.SmartFrame.init();
      }
    }, 600);

    return () => {
      clearTimeout(reinitTimeout);
      // Clean up scripts on unmount / slug change to prevent duplicates
      addedScripts.forEach((s) => s.remove());
    };
  }, [post]); // Re-runs whenever the post changes (navigating between blog posts)

  // ── Fetch post ──
  useEffect(() => {
    if (!slug) return;
    // Skip fetching if post is already preloaded by the server
    if (post && post.slug === slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true); setNotFound(false); setPost(null);
    fetch(`${WP_API_BASE}/posts?slug=${encodeURIComponent(slug)}&_embed=1`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() as Promise<WPPost[]>; })
      .then((data) => { if (cancelled) return; if (!data.length) setNotFound(true); else setPost(data[0]); })
      .catch(() => { if (!cancelled) setNotFound(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [slug]);

  // ── Fetch related articles (same category, fallback to latest) ──
  useEffect(() => {
    if (!post) return;
    let cancelled = false;
    const catId = post.categories?.[0];
    const url = catId
      ? `${WP_API_BASE}/posts?per_page=8&categories=${catId}&_embed=1&exclude=${post.id}`
      : `${WP_API_BASE}/posts?per_page=8&_embed=1&exclude=${post.id}`;
    fetch(url)
      .then((r) => r.json() as Promise<WPPost[]>)
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data) && data.length >= 6) {
          setRelated(data.slice(0, 6).map(normalizeRelated));
        } else if (catId) {
          fetch(`${WP_API_BASE}/posts?per_page=8&_embed=1&exclude=${post.id}`)
            .then((r2) => r2.json() as Promise<WPPost[]>)
            .then((fallbackData) => {
              if (!cancelled && Array.isArray(fallbackData)) {
                setRelated(fallbackData.slice(0, 6).map(normalizeRelated));
              } else if (!cancelled && Array.isArray(data)) {
                setRelated(data.slice(0, 6).map(normalizeRelated));
              }
            })
            .catch(() => {
              if (!cancelled && Array.isArray(data)) setRelated(data.slice(0, 6).map(normalizeRelated));
            });
        } else if (Array.isArray(data)) {
          setRelated(data.slice(0, 6).map(normalizeRelated));
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [post]);

  // ── Fetch 3 sidebar projects ──
  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/project?per_page=3&_embed=1`)
      .then((r) => r.json() as Promise<WPProject[]>)
      .then((data) => { if (!cancelled) setSidebarProjects(data.map(normalizeProject)); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  if (loading) return <BlogPageSkeleton />;
  if (notFound || !post) return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-white px-5 pt-36 pb-20 text-center">
      <p className="text-[16px] text-foreground/65">Article not found.</p>
      <button type="button" onClick={() => navigate(-1)} className={btn.dark}>
        <ArrowLeft size={16} /> Go back
      </button>
    </div>
  );

  /* ── Derived ── */
  const displayTitle  = decodeHtmlEntities(post.title.rendered);
  const formattedDate = formatDate(post.date);
  const allTerms = post._embedded?.["wp:term"]?.flat() || [];
  const categories = allTerms
    .filter((t: any) => t?.taxonomy === "category")
    .map((t: any) => ({
      id: t.id, name: decodeHtmlEntities(t.name), slug: t.slug,
    }));
  const articleTags  = getArticleTags(post.aioseo_head_json?.schema, post);
  const articleNode  = getSchemaArticleNode(post.aioseo_head_json?.schema);
  const authorName   = typeof articleNode?.author === "object" && articleNode?.author !== null
    ? (articleNode.author as { name?: string }).name ?? "" : "";
  const showAuthor   = authorName && authorName.toLowerCase() !== "admin";

  return (
    <div className="min-h-screen">
      <ReadingProgressBar />
      <CustomCursor />

      {/* The whole article reads directly on a white band */}
      <article className="bg-white">
        {/* ═══════════════ HERO ═══════════════ */}
        <header ref={heroRef} className="pt-32 md:pt-44">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[980px]"
            >
              {/* BACK BUTTON */}
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="group mb-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground/55 transition-colors hover:text-[hsl(var(--kola))]"
              >
                <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                Back
              </button>

              {/* CATEGORIES */}
              {categories.length > 0 && (
                <div className="mb-6 flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug || cat.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                      className="r-20 border border-foreground/15 px-2.5 py-1 text-[12.5px] font-medium text-foreground/75 transition-colors hover:border-[hsl(var(--kola))] hover:text-[hsl(var(--kola))]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* TITLE */}
              <h1 className="w-full font-display text-[clamp(2.1rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-balance break-words">
                {displayTitle}
              </h1>

              {/* META */}
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-foreground/55 md:mt-8">
                <time dateTime={post.date}>{formattedDate}</time>
                {showAuthor && (
                  <><span className="h-3 w-px shrink-0 bg-foreground/25" aria-hidden="true" /><span>By {authorName}</span></>
                )}
              </div>
            </motion.div>

            {/* HERO IMAGE */}
            <motion.div
              className="r-14 mt-10 aspect-[16/10] w-full overflow-hidden bg-foreground/[0.06] md:mt-14 md:aspect-[2/1]"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.img
                src={featuredImg}
                alt={altText}
                style={{ y: imgY, scale: imgScale }}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </motion.div>
          </Container>
        </header>

        {/* ═══════════════ ARTICLE + SIDEBAR ═══════════════ */}
        <section className="pt-12 pb-16 md:pt-16 md:pb-[104px]">
          <Container>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">

              {/* ── ARTICLE BODY: open, at a reading measure ── */}
              <div className="min-w-0 max-w-[760px]">
                <div
                  ref={contentRef}
                  className={ARTICLE_STYLES}
                  dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                />

                {/* TAGS AT END OF ARTICLE */}
                {articleTags.length > 0 && (
                  <div className="mt-12 border-t border-foreground/[0.12] pt-8 md:mt-16">
                    <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {articleTags.map((tag) => (
                        <Link
                          key={tag}
                          to={`/tag/${encodeURIComponent(tag.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}`}
                          className="r-20 border border-foreground/15 px-2.5 py-1 text-[12.5px] text-foreground/70 transition-colors hover:border-[hsl(var(--kola))] hover:text-[hsl(var(--kola))]"
                        >
                          #{tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* ── SIDEBAR: open sticky column behind a vertical hairline on desktop, stacked under the article on smaller screens ── */}
              {sidebarProjects.length > 0 && (
                <aside
                  className="border-t border-foreground/[0.12] pt-10 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0"
                  aria-label="Our Projects"
                >
                  <div className="lg:sticky lg:top-28">
                    <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.12em] text-foreground/55 sm:mb-6 lg:mb-2">
                      Our Projects
                    </p>
                    <div className="grid grid-cols-1 divide-y divide-foreground/[0.12] sm:grid-cols-3 sm:gap-6 sm:divide-y-0 lg:grid-cols-1 lg:gap-0 lg:divide-y">
                      {sidebarProjects.slice(0, 3).map((project, i) => (
                        <ProjectSidebarCard key={project.slug} project={project} index={i} />
                      ))}
                    </div>
                    <Link
                      to="/projects"
                      className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-foreground transition-colors hover:text-[hsl(var(--kola))]"
                    >
                      View all projects
                      <Arrow />
                    </Link>
                  </div>
                </aside>
              )}

            </div>
          </Container>
        </section>
      </article>

      {/* ═══════════════ RELATED ARTICLES ═══════════════ */}
      {related.length > 0 && (
        <Section label="Related Articles" tone="grey">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <H2>Related articles</H2>
            <Link to="/blogs">
              <TextLink>View all articles</TextLink>
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 6).map((p, i) => (
              <RelatedCard key={p.slug} post={p} index={i} />
            ))}
          </div>
        </Section>
      )}

      <CtaPanel title="Let's build something that works for you.">
        <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
          Start a Project
          <Arrow />
        </button>
      </CtaPanel>

      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />
      <CTAFooter hideHeading />
    </div>
  );
};

export default BlogPage;
