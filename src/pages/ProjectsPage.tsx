import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useCallback, memo } from "react";
import { ArrowLeft, ArrowUpRight, Plus } from "lucide-react";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import Loading from "@/components/Projectpageloader";
import ContactForm from "@/components/ContactForm";
import ProjectCTA from "@/components/ProjectCTA";
import { Arrow, Chip, Container, H2, Reveal, Section, btn, line } from "@/components/home/ui";
import { setCachedSlugType } from "./SlugResolver";

/* ══════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════ */

const WP_API_BASE = "https://cms.kolacommunications.com/wp-json/wp/v2";

/* ══════════════════════════════════════════
   TYPES
══════════════════════════════════════════ */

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
  title?: string;
  description?: string;
  canonical_url?: string;
  robots?: string;
  keywords?: string;
  schema?: AioseoSchema;
  [key: string]: unknown;
}

interface WPProject {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string; protected: boolean };
  featured_media: number;
  date: string;
  aioseo_head_json?: AioseoHeadJson;
  acf?: {
    client_requirement_solution?: string;
    project_link?: string;
    live_url?: string;
    liveUrl?: string;
    hover_img?: string;
    tags?: string[];
    images?: string[];
    [key: string]: any;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text?: string }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string; taxonomy: string }>>;
  };
}

interface NormalizedProject {
  id: number;
  slug: string;
  title: string;
  img: string;
  formattedDate: string;
  category?: string;
  tags: string[];
}

interface ContentSection {
  heading: string;
  bodyHtml: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface NormalizedBlog {
  id: number;
  slug: string;
  title: string;
  img: string;
  formattedDate: string;
  categories: string[];
}

/* ══════════════════════════════════════════
   HELPERS
══════════════════════════════════════════ */

const stripHtml = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

/**
 * Decode HTML entities — handles &amp; → &, &#038; → &, &#8220; → ", etc.
 */
const decodeHtmlEntities = (str: string): string => {
  if (typeof document === "undefined") return str;
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
};

const getArticleSection = (seo?: AioseoHeadJson): string => {
  if (!seo?.schema) return "";
  const s = seo.schema;
  if (Array.isArray(s["@graph"])) {
    const article = s["@graph"].find(
      (n) => n["@type"] === "Article" || n["@type"] === "NewsArticle" || n["@type"] === "WebPage"
    );
    if (article?.articleSection) return article.articleSection as string;
  }
  if (typeof s.articleSection === "string") return s.articleSection;
  return "";
};

const getSchemaImageUrl = (seo?: AioseoHeadJson): string => {
  if (!seo?.schema) return "";
  const s = seo.schema;
  if (Array.isArray(s["@graph"])) {
    const article = s["@graph"].find(
      (n) => n["@type"] === "Article" || n["@type"] === "NewsArticle" || n["@type"] === "WebPage"
    );
    if (
      article?.image &&
      typeof (article.image as { url?: string }).url === "string"
    )
      return (article.image as { url: string }).url;
  }
  return "";
};

const normalizeOther = (p: WPProject): NormalizedProject => {
  if (p.slug) {
    setCachedSlugType(p.slug, "project");
  }
  const img =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    getSchemaImageUrl(p.aioseo_head_json) ??
    "/placeholder.jpg";
  const rawSection = getArticleSection(p.aioseo_head_json);
  const termTags = (p as any)._embedded?.["wp:term"]?.flat()?.map((t: any) => decodeHtmlEntities(t.name)) ?? [];
  const acfTags = p.acf?.tags?.map(decodeHtmlEntities) ?? [];
  const sectionTags = rawSection ? rawSection.split(",").map((t: string) => decodeHtmlEntities(t.trim())).filter(Boolean) : [];
  const tags: string[] = Array.from(new Set([...sectionTags, ...termTags, ...acfTags])).filter(Boolean).slice(0, 3);
  const allTerms = (p as any)._embedded?.["wp:term"]?.flat() || [];
  const termCategories = allTerms.filter((t: any) => t?.taxonomy === "project-category" && t?.name).map((t: any) => decodeHtmlEntities(t.name));
  const category = termCategories.length > 0 ? termCategories[0] : (sectionTags.length > 0 ? sectionTags[0] : undefined);

  return {
    id: p.id,
    slug: p.slug,
    title: decodeHtmlEntities(p.title.rendered),
    img,
    formattedDate: formatDate(p.date),
    category,
    tags,
  };
};

const formatDate = (iso: string): string => {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

const normalizeBlog = (p: any): NormalizedBlog => {
  if (p.slug) {
    setCachedSlugType(p.slug, "blog");
  }
  const img =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    getSchemaImageUrl(p.aioseo_head_json) ??
    "/placeholder.jpg";
  const catTerms = p._embedded?.["wp:term"]?.[0]?.map((t: any) => decodeHtmlEntities(t.name)) ?? [];
  const tagTerms = p._embedded?.["wp:term"]?.[1]?.map((t: any) => decodeHtmlEntities(t.name)) ?? [];
  const rawSection = getArticleSection(p.aioseo_head_json);
  const sectionTags = rawSection ? rawSection.split(",").map((t: string) => decodeHtmlEntities(t.trim())).filter(Boolean) : [];
  const allTags = Array.from(new Set([...catTerms, ...sectionTags, ...tagTerms])).filter(Boolean).slice(0, 3);

  return {
    id: p.id,
    slug: p.slug,
    title: decodeHtmlEntities(p.title?.rendered ?? ""),
    img,
    formattedDate: formatDate(p.date),
    categories: allTags,
  };
};

const extractContentLiveUrl = (html: string): string => {
  const match = /<a\s+[^>]*href="([^"]+)"[^>]*>[^<]*live[^<]*<\/a>/i.exec(html);
  return match ? match[1].trim() : "";
};

const removeContentLiveParagraph = (html: string): string =>
  html
    .replace(/<p[^>]*>\s*<a\s+[^>]*href="[^"]+"[^>]*>[^<]*live[^<]*<\/a>\s*<\/p>/gi, "")
    .replace(/<a\s+[^>]*href="[^"]+"[^>]*>[^<]*live[^<]*<\/a>/gi, "");

const formatBodyHtml = (html: string): string => {
  let formatted = html;
  if (!/<(p|div|ul|ol|table|blockquote|details)/i.test(formatted)) {
    formatted = formatted
      .split(/\r?\n\r?\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${p.replace(/\r?\n/g, "<br />")}</p>`)
      .join("");
  }
  return formatted.replace(/<a\s+([^>]*href="[^"]+"[^>]*)>/gi, (match, attrs) => {
    let newAttrs = attrs;
    if (!/target=/i.test(newAttrs)) {
      newAttrs += ' target="_blank" rel="noopener noreferrer"';
    }
    return `<a ${newAttrs}>`;
  });
};

const parseContentSections = (html: string): ContentSection[] => {
  const normalised = html.replace(/>\s+</g, "><").trim();
  const parts = normalised.split(/(?=<h3[\s>])/gi);
  const sections: ContentSection[] = [];

  for (const part of parts) {
    const h3Match = part.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
    if (!h3Match) {
      const stripped = part.replace(/<[^>]+>/g, "").trim();
      if (stripped) sections.push({ heading: "", bodyHtml: part.trim() });
      continue;
    }
    const heading = decodeHtmlEntities(
      h3Match[1].replace(/<[^>]+>/g, "").trim()
    );
    const bodyHtml = part
      .slice(part.indexOf(h3Match[0]) + h3Match[0].length)
      .trim();
    if (heading || bodyHtml) sections.push({ heading, bodyHtml });
  }

  return sections;
};

const parseFaqItems = (html: string): FaqItem[] => {
  const items: FaqItem[] = [];
  const detailRegex = /<details[^>]*>([\s\S]*?)<\/details>/gi;
  let match: RegExpExecArray | null;

  while ((match = detailRegex.exec(html)) !== null) {
    const inner = match[1];
    const summaryMatch = inner.match(/<summary[^>]*>([\s\S]*?)<\/summary>/i);
    if (!summaryMatch) continue;
    const question = decodeHtmlEntities(
      summaryMatch[1].replace(/<[^>]+>/g, "").trim()
    );
    const rawAnswer = inner
      .replace(/<summary[^>]*>[\s\S]*?<\/summary>/i, "")
      .trim();
    const answer = formatBodyHtml(decodeHtmlEntities(rawAnswer));
    if (question) items.push({ question, answer });
  }

  if (!items.length) {
    const pRegex = /<p[^>]*><strong[^>]*>(.*?)<\/strong>([\s\S]*?)<\/p>/gi;
    while ((match = pRegex.exec(html)) !== null) {
      const question = decodeHtmlEntities(
        match[1].replace(/<[^>]+>/g, "").trim()
      );
      const answer = formatBodyHtml(decodeHtmlEntities(match[2].trim()));
      if (question) items.push({ question, answer });
    }
  }

  return items;
};

/* ══════════════════════════════════════════
   SEO HOOK
══════════════════════════════════════════ */

const upsertMeta = (sel: string, attrKey: string, attrVal: string, content: string) => {
  if (!content) return;
  let el = document.head.querySelector<HTMLMetaElement>(sel);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrKey, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  if (!href) return;
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

const upsertJsonLd = (data: object) => {
  const ID = "kola-project-jsonld";
  let el = document.getElementById(ID) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = ID;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
};

const useProjectSEO = (project: WPProject | null, img: string, plainDesc: string) => {
  useEffect(() => {
    if (!project) return;
    const seo = project.aioseo_head_json;
    const metaTitle = seo?.title ?? decodeHtmlEntities(project.title.rendered);
    const metaDesc = seo?.description ?? plainDesc;
    const canonical =
      seo?.canonical_url && !seo.canonical_url.includes("cms.kolacommunications.com")
        ? seo.canonical_url
        : `https://kolacommunications.com/${project.slug}`;
    const ogImage = getSchemaImageUrl(seo) || img;
    const prevTitle = document.title;
    document.title = metaTitle;

    upsertMeta('meta[name="description"]', "name", "description", metaDesc);
    upsertMeta('meta[name="keywords"]', "name", "keywords", seo?.keywords ?? "");
    upsertMeta('meta[name="robots"]', "name", "robots", seo?.robots ?? "");
    upsertCanonical(canonical);
    upsertMeta('meta[property="og:type"]', "property", "og:type", "article");
    upsertMeta('meta[property="og:title"]', "property", "og:title", metaTitle);
    upsertMeta('meta[property="og:description"]', "property", "og:description", metaDesc);
    upsertMeta('meta[property="og:image"]', "property", "og:image", ogImage);
    upsertMeta('meta[property="og:url"]', "property", "og:url", canonical);
    upsertMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", metaTitle);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", metaDesc);
    upsertMeta('meta[name="twitter:image"]', "name", "twitter:image", ogImage);
    upsertMeta('meta[property="article:section"]', "property", "article:section", getArticleSection(seo));
    if (seo?.schema) upsertJsonLd(seo.schema);

    return () => {
      document.title = prevTitle;
      document.getElementById("kola-project-jsonld")?.remove();
    };
  }, [project, img, plainDesc]);
};


/* ══════════════════════════════════════════
   UI PRIMITIVES
══════════════════════════════════════════ */

/* Long-form case-study text coming from WordPress */
const PROSE =
  "text-[17px] md:text-[18px] leading-[1.75] text-foreground/80 break-words " +
  "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0 " +
  "[&_p]:mb-5 " +
  "[&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:font-display [&_h2]:text-[26px] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground " +
  "[&_h4]:mt-8 [&_h4]:mb-3 [&_h4]:font-display [&_h4]:text-[20px] [&_h4]:font-medium [&_h4]:tracking-[-0.02em] [&_h4]:text-foreground " +
  "[&_ul]:mb-5 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 " +
  "[&_ol]:mb-5 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 " +
  "[&_li]:marker:text-[hsl(var(--kola))] " +
  "[&_strong]:font-semibold [&_strong]:text-foreground " +
  "[&_a]:font-medium [&_a]:text-[hsl(var(--kola))] [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:no-underline " +
  "[&_img]:my-6 [&_img]:h-auto [&_img]:max-w-full " +
  "[&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[hsl(var(--kola))] [&_blockquote]:pl-5 [&_blockquote]:text-foreground " +
  "[&_table]:my-6 [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto";

const PILL =
  "r-20 inline-flex shrink-0 items-center whitespace-nowrap border border-foreground/15 px-3 py-1.5 text-[13px] font-medium leading-none text-foreground/70 transition-colors duration-150 hover:border-kola hover:text-kola";

const MEDIA_GRID = "grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3";

/* ══════════════════════════════════════════
   FAQ ACCORDION (same rows as the homepage FAQ)
══════════════════════════════════════════ */

const FaqAccordion = memo(({ items }: { items: FaqItem[] }) => {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = useCallback(
    (i: number) => setOpen((prev) => (prev === i ? null : i)),
    []
  );

  return (
    <ul className={`border-t ${line}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className={`border-b ${line}`}>
            <h3>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
                aria-controls={`project-faq-${i}`}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left font-display text-[18px] font-medium leading-snug tracking-[-0.02em] md:py-6 md:text-[20px]"
              >
                <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">{item.question}</span>
                <Plus
                  size={20}
                  aria-hidden="true"
                  className={`mt-0.5 shrink-0 transition-all duration-300 ${isOpen ? "rotate-45 text-kola" : "text-foreground/50"}`}
                />
              </button>
            </h3>
            {/* Always in the DOM so search engines and AI tools can read it */}
            <div
              id={`project-faq-${i}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className={`overflow-hidden ${isOpen ? "" : "invisible"}`}>
                <div
                  className="pb-6 pr-10 text-[16px] leading-[26px] text-foreground/65 md:text-[17px] md:leading-[28px] [&>p]:mb-2 [&>p:last-child]:mb-0 [&_a]:text-[hsl(var(--kola))] [&_a]:underline [&_a]:underline-offset-4"
                  dangerouslySetInnerHTML={{ __html: item.answer }}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
});

/* ══════════════════════════════════════════
   VIEW LIVE SITE BUTTON
══════════════════════════════════════════ */

const ViewLiveButton = memo(({ href }: { href: string }) => {
  if (!href) return null;
  return (
    <Reveal className="mt-10">
      <a href={href} target="_blank" rel="noopener noreferrer" className={btn.primary}>
        View live site
        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </Reveal>
  );
});

/* ══════════════════════════════════════════
   CONTENT SECTION BLOCK
══════════════════════════════════════════ */

const ContentSectionBlock = memo(({
  section,
  delay = 0,
  isFirst = false,
}: {
  section: ContentSection;
  delay?: number;
  isFirst?: boolean;
  liveUrl?: string;
}) => {
  const isFAQ = /faq|frequently asked/i.test(section.heading);
  const faqItems = isFAQ ? parseFaqItems(section.bodyHtml) : [];
  const hasHeading = section.heading.trim().length > 0;

  return (
    <Reveal delay={Math.min(delay, 0.2)}>
      <section className={isFirst ? "" : `mt-12 border-t ${line} pt-12 md:mt-16 md:pt-16`}>
        {hasHeading && (
          <h2 className="mb-6 font-display text-[28px] font-medium leading-[1.12] tracking-[-0.035em] md:text-[36px]">
            {section.heading}
          </h2>
        )}

        {isFAQ && faqItems.length > 0 ? (
          <FaqAccordion items={faqItems} />
        ) : (
          <div
            className={PROSE}
            dangerouslySetInnerHTML={{ __html: formatBodyHtml(section.bodyHtml) }}
          />
        )}
      </section>
    </Reveal>
  );
});

/* ══════════════════════════════════════════
   LATEST ARTICLE ROW (numbered, hairline between rows)
══════════════════════════════════════════ */
const BlogSidebarCard = memo(({ post, index }: { post: NormalizedBlog; index: number }) => {
  const num = String(index + 1).padStart(2, "0");
  return (
    <li className={`border-b ${line}`}>
      <Link to={`/${post.slug}`} className="group flex items-start gap-4 py-4">
        <span
          aria-hidden="true"
          className="shrink-0 select-none pt-0.5 font-display text-[15px] font-medium leading-none text-kola"
        >
          {num}
        </span>
        <span className="min-w-0 flex-1 text-[15px] font-medium leading-[1.4] text-foreground/80 transition-all duration-300 group-hover:translate-x-1 group-hover:text-kola">
          {post.title}
        </span>
      </Link>
    </li>
  );
});

/* ══════════════════════════════════════════
   OTHER PROJECT ITEM: image, then title and category straight on the band (no card)
══════════════════════════════════════════ */
const OtherProjectCard = memo(({ project, index }: { project: NormalizedProject; index: number }) => (
  <Reveal delay={(index % 3) * 0.07} className="h-full min-w-0">
    <Link to={`/${project.slug}`} className="group flex h-full min-w-0 flex-col">
      <div className="r-14 relative aspect-[3/2] overflow-hidden bg-foreground/[0.06]">
        <img
          src={project.img}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col pt-5">
        <h3 className="flex items-start justify-between gap-4 font-display text-[22px] font-medium leading-tight tracking-[-0.03em]">
          <span className="min-w-0 transition-transform duration-300 group-hover:translate-x-1">{project.title}</span>
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-foreground/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola"
          />
        </h3>
        {project.category && (
          <div className="no-scrollbar mt-auto flex flex-nowrap gap-1.5 overflow-x-auto pt-3">
            <span className="r-20 shrink-0 whitespace-nowrap border border-foreground/15 px-2.5 py-1 text-[12.5px] font-medium text-foreground/65">
              {project.category}
            </span>
          </div>
        )}
      </div>
    </Link>
  </Reveal>
));

/* ══════════════════════════════════════════
   PROJECT PAGE
══════════════════════════════════════════ */

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [project, setProject] = useState<WPProject | null>(() => {
    if (typeof window !== "undefined" && (window as any).__INITIAL_DATA__?.project?.slug === slug) {
      return (window as any).__INITIAL_DATA__.project;
    }
    return null;
  });
  const [otherProjects, setOtherProjects] = useState<NormalizedProject[]>([]);
  const [latestBlogs, setLatestBlogs] = useState<NormalizedBlog[]>([]);
  const [loading, setLoading] = useState(() => {
    if (typeof window !== "undefined" && (window as any).__INITIAL_DATA__?.project?.slug === slug) {
      return false;
    }
    return true;
  });
  const [notFound, setNotFound] = useState(false);
  const [contactFormOpen, setContactFormOpen] = useState(false);


  const featuredImg =
    project?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ??
    project?.acf?.hover_img ??
    project?.acf?.images?.[0] ??
    getSchemaImageUrl(project?.aioseo_head_json) ??
    "";
  const altText =
    project?._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ??
    (project ? decodeHtmlEntities(project.title.rendered) : "");
  const plainDesc = project
    ? stripHtml(
        project.content?.rendered ||
        project.acf?.client_requirement_solution ||
        project.acf?.content ||
        ""
      ).slice(0, 160)
    : "";

  useProjectSEO(project, featuredImg, plainDesc);

  useEffect(() => {
    if (!slug) return;
    if (project && project.slug === slug) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true); setNotFound(false); setProject(null);

    fetch(`${WP_API_BASE}/project?slug=${encodeURIComponent(slug)}&_embed=1`)
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() as Promise<WPProject[]>; })
      .then((data) => { if (cancelled) return; if (!data.length) setNotFound(true); else setProject(data[0]); })
      .catch(() => { if (!cancelled) setNotFound(true); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    fetch(`${WP_API_BASE}/project?per_page=6&_embed=1`)
      .then((r) => r.json() as Promise<WPProject[]>)
      .then((data) => {
        if (!cancelled && Array.isArray(data))
          setOtherProjects(
            data.filter((p) => p.slug !== slug).slice(0, 3).map(normalizeOther)
          );
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/posts?per_page=8&_embed=1`)
      .then((r) => r.json() as Promise<any[]>)
      .then((data) => {
        if (!cancelled && Array.isArray(data)) {
          setLatestBlogs(data.map(normalizeBlog).slice(0, 6));
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Loading />;

  if (notFound || !project)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-background px-5 text-center">
        <p className="text-[16px] leading-[26px] text-foreground/65">Project not found.</p>
        <button type="button" onClick={() => navigate(-1)} className={btn.dark}>
          <ArrowLeft size={16} /> Go back
        </button>
      </div>
    );

  const rawContent =
    (project.content?.rendered && project.content.rendered.trim().length > 0)
      ? project.content.rendered
      : (project.acf?.client_requirement_solution || project.acf?.content || "");

  const liveUrl =
    project.acf?.live_url ??
    project.acf?.liveUrl ??
    project.acf?.project_link ??
    extractContentLiveUrl(rawContent) ??
    "";

  const cleanedContent = removeContentLiveParagraph(rawContent);

  const articleSection = getArticleSection(project.aioseo_head_json);
  const allTerms = (project as any)._embedded?.["wp:term"]?.flat() || [];
  
  const termCategories: Array<{ name: string; slug: string }> = allTerms
    .filter((t: any) => t?.taxonomy === "project-category")
    .map((t: any) => ({
      name: decodeHtmlEntities(t?.name ?? ""),
      slug: t?.slug ?? String(t?.name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    }))
    .filter((t: any) => Boolean(t.name));

  const termTags: Array<{ name: string; slug: string }> = allTerms
    .filter((t: any) => t?.taxonomy === "project-tag")
    .map((t: any) => ({
      name: decodeHtmlEntities(t?.name ?? ""),
      slug: t?.slug ?? String(t?.name ?? "").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    }))
    .filter((t: any) => Boolean(t.name));

  const acfTags: Array<{ name: string; slug: string }> =
    (project.acf?.tags?.map(decodeHtmlEntities) ?? []).map((t: string) => ({
      name: t,
      slug: t.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    }));

  const sectionTags: Array<{ name: string; slug: string }> = (articleSection
    ? articleSection.split(",").map((t) => decodeHtmlEntities(t.trim())).filter(Boolean)
    : []).map((t: string) => ({
      name: t,
      slug: t.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    }));

  const categories: Array<{ name: string; slug: string }> = termCategories.length > 0
    ? termCategories
    : (sectionTags.length > 0 ? sectionTags : acfTags);

  const tags: Array<{ name: string; slug: string }> = Array.from(
    new Map(
      [...termTags, ...acfTags].map((item) => [item.slug, item])
    ).values()
  );

  const hoverImg = project.acf?.hover_img ?? featuredImg;
  const extraImages: string[] = project.acf?.images ?? [];
  const allImages = [featuredImg, hoverImg, ...extraImages]
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i);

  const sections = parseContentSections(cleanedContent);
  const displayTitle = decodeHtmlEntities(project.title.rendered);
  const hasFaqSection = sections.some((s) => /faq|frequently asked/i.test(s.heading));

  const galleryImages = allImages.filter((img) => img && img !== "/placeholder.jpg" && img !== featuredImg);
  const hasFeaturedImg = Boolean(featuredImg) && featuredImg !== "/placeholder.jpg";
  const hasSidebar = latestBlogs.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <ContactForm open={contactFormOpen} onClose={() => setContactFormOpen(false)} />

      <main>
        {/* ═══════════════ HERO ═══════════════ */}
        <section className="pt-36 md:pt-48 pb-16 md:pb-[104px]">
          <Container>
            <Reveal>
              {/* BACK */}
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="group mb-8 inline-flex items-center gap-2 text-[14px] font-medium text-foreground/55 transition-colors hover:text-kola"
              >
                <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
                Back
              </button>

              <div>
                <Chip>Case study</Chip>
              </div>

              {/* TITLE */}
              <h1 className="mt-6 max-w-[20ch] break-words font-display text-[clamp(2.5rem,6.4vw,5rem)] font-medium leading-[1] tracking-[-0.05em] text-balance">
                {displayTitle}
              </h1>

              {/* CATEGORIES (BELOW TITLE): one line, scrolls sideways on phones */}
              {categories.length > 0 && (
                <div className={`mt-10 border-t ${line} pt-6 md:mt-14`}>
                  <ul className="no-scrollbar -mx-5 flex flex-nowrap gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
                    {categories.slice(0, 3).map((cat) => (
                      <li key={cat.slug} className="shrink-0">
                        <button
                          type="button"
                          onClick={() => navigate(`/project-category/${encodeURIComponent(cat.slug)}`)}
                          className={PILL}
                        >
                          {cat.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>

            {/* FEATURED IMAGE, 3:2 */}
            {hasFeaturedImg && (
              <Reveal delay={0.1} className="mt-12 md:mt-16">
                <figure className="r-14 relative aspect-[3/2] overflow-hidden bg-foreground/[0.06]">
                  <img
                    src={featuredImg}
                    alt={altText}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                    onError={(e) => {
                      (e.currentTarget.closest("figure") as HTMLElement | null)?.remove();
                    }}
                  />
                </figure>
              </Reveal>
            )}

            {/* MORE IMAGES (phones): swipe sideways */}
            {galleryImages.length > 0 && (
              <div className="no-scrollbar -mx-5 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:hidden">
                {galleryImages.map((src, i) => (
                  <div
                    key={src}
                    className="r-14 relative aspect-[3/2] w-[78vw] shrink-0 snap-center overflow-hidden bg-foreground/[0.06]"
                  >
                    <img
                      src={src}
                      alt={`${displayTitle} ${i + 2}`}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget.parentElement as HTMLElement)?.remove();
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </Container>
        </section>

        {/* ═══════════════ CONTENT + LATEST ARTICLES ═══════════════ */}
        <Section tone="white">
          <div
            className={
              hasSidebar
                ? "grid grid-cols-1 items-start gap-16 lg:grid-cols-[minmax(0,760px)_minmax(0,1fr)] lg:gap-20"
                : "max-w-[760px]"
            }
          >
            {/* ── CASE STUDY ── */}
            <article className="min-w-0">
              {sections.length > 0 ? (
                sections.map((section, idx) => (
                  <ContentSectionBlock
                    key={`${section.heading}-${idx}`}
                    section={section}
                    delay={0.04 + idx * 0.06}
                    isFirst={idx === 0}
                    liveUrl={liveUrl}
                  />
                ))
              ) : (
                <Reveal>
                  <div className={PROSE} dangerouslySetInnerHTML={{ __html: cleanedContent }} />
                </Reveal>
              )}

              {liveUrl && <ViewLiveButton href={liveUrl} />}

              {/* TAGS AT END (below the FAQs) */}
              {tags.length > 0 && (
                <Reveal className={`mt-14 border-t ${line} pt-8`}>
                  <h2 className="mb-5 flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-foreground/60">
                    <span className="h-2 w-2 bg-kola" aria-hidden="true" />
                    Tags
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <li key={tag.slug}>
                        <button
                          type="button"
                          onClick={() => navigate(`/project-tag/${encodeURIComponent(tag.slug)}`)}
                          className={PILL}
                        >
                          #{tag.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </article>

            {/* ── LATEST ARTICLES: sticky column, hairline rows ── */}
            {hasSidebar && (
              <aside
                className={`min-w-0 border-t ${line} pt-8 lg:sticky lg:top-28 lg:self-start lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0`}
                aria-label="Latest articles"
              >
                <h2 className="mb-3 flex items-center gap-2.5 text-[12px] font-semibold uppercase leading-none tracking-[0.12em] text-foreground/60">
                  <span className="h-2 w-2 bg-kola" aria-hidden="true" />
                  Latest Articles
                </h2>
                <ul className="flex flex-col">
                  {latestBlogs.slice(0, 6).map((post, i) => (
                    <BlogSidebarCard key={post.slug} post={post} index={i} />
                  ))}
                </ul>
                <Link
                  to="/blogs"
                  className="group mt-6 inline-flex items-center gap-2 border-b border-foreground/40 pb-1 text-[15px] font-medium text-foreground transition-colors hover:border-foreground"
                >
                  View all articles
                  <Arrow />
                </Link>
              </aside>
            )}
          </div>
        </Section>

        {/* ═══════════════ OTHER PROJECTS ═══════════════ */}
        {otherProjects.length > 0 && (
          <Section label="Other projects">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-5 md:mb-16">
              <H2>Other Projects</H2>
              <Link to="/projects" className={btn.outline}>
                View all projects
                <Arrow />
              </Link>
            </Reveal>
            <div className={MEDIA_GRID}>
              {otherProjects.slice(0, 3).map((p, i) => (
                <OtherProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          </Section>
        )}

        <ProjectCTA onStart={() => setContactFormOpen(true)} />
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ProjectPage;
