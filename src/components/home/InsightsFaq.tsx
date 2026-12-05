import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { WP_API_BASE } from "@/components/ProjectsSection";
import { POST_FIELDS, normalizePost, type NormalizedPost, type WPPost } from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";
import { Arrow, Body, Chip, CtaPanel, H2, Hi, Reveal, Section, SectionHeader, TextLink, btn, line } from "./ui";

const FAQS = [
  {
    q: "What services does Kola Communications offer?",
    a: "We are a full-service digital agency offering website development, SEO, AEO & GEO, AI automation, mobile app development, performance marketing, lead generation, social media marketing, content creation and brand identity design.",
  },
  { q: "Do you work with businesses outside of India?", a: "Yes, we work with clients globally across the US, Europe, and the Middle East." },
  {
    q: "How long does it take to see results?",
    a: "Website projects take 3–6 weeks. SEO takes 60–90 days. Ads can be faster depending on budget.",
  },
  { q: "Do you offer one-time projects or retainers?", a: "We offer both one-time projects and monthly retainers based on your needs." },
  { q: "How do I get started?", a: "Book a discovery call and we'll guide you with a tailored strategy." },
  { q: "Will I have a dedicated contact?", a: "Yes, every client gets a dedicated account manager." },
  { q: "How do you measure results?", a: "We track traffic, leads, conversions, and campaign performance." },
  { q: "Do you sign NDAs?", a: "Yes, we respect confidentiality and sign NDAs when needed." },
];

const GRID = "grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 md:gap-y-14 lg:grid-cols-3";

const InsightsFaq = () => {
  const [posts, setPosts] = useState<NormalizedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${WP_API_BASE}/posts?per_page=3&_embed=wp:featuredmedia,wp:term&orderby=date&order=desc&_fields=${POST_FIELDS}`)
      .then((r) => r.json() as Promise<WPPost[]>)
      .then((data) => {
        if (!cancelled && Array.isArray(data)) setPosts(data.map(normalizePost));
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Insights: media grid straight on the band */}
      <Section id="insights" tone="grey">
        <SectionHeader
          chip="Insights"
          title={
            <>
              Notes on websites, <Hi>search and growth.</Hi>
            </>
          }
          intro="Practical guides and playbooks from our team on web performance, SEO, AI search visibility, and digital growth."
          action={
            <Link to="/blogs">
              <TextLink>Read the blog</TextLink>
            </Link>
          }
        />

        {loading ? (
          <div className={GRID} aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`animate-pulse ${i === 2 ? "sm:hidden lg:block" : ""}`}>
                <div className="r-14 aspect-[16/10] bg-foreground/[0.07]" />
                <div className="mt-5 h-4 w-32 bg-foreground/[0.06]" />
                <div className="mt-4 h-6 w-full bg-foreground/[0.07]" />
                <div className="mt-2 h-6 w-2/3 bg-foreground/[0.07]" />
                <div className="mt-6 h-4 w-24 bg-foreground/[0.05]" />
              </div>
            ))}
          </div>
        ) : (
          <ul className={GRID}>
            {posts.map((p, i) => (
              <li key={p.slug} className={`min-w-0 ${i === 2 ? "sm:hidden lg:block" : ""}`}>
                <Reveal delay={i * 0.08} className="h-full">
                  <Link to={`/${p.slug}`} className="group flex h-full flex-col">
                    <div className="r-14 relative aspect-[16/10] overflow-hidden bg-foreground/[0.07]">
                      <img
                        src={p.img}
                        alt={p.imgAlt}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-5 flex items-center gap-2.5 text-[13px] text-foreground/55">
                      {p.categories[0] && (
                        <>
                          <span className="min-w-0 truncate font-semibold uppercase tracking-[0.08em] text-kola">{p.categories[0]}</span>
                          <span className="h-3 w-px shrink-0 bg-foreground/20" aria-hidden="true" />
                        </>
                      )}
                      <time dateTime={p.date} className="shrink-0">
                        {p.formattedDate}
                      </time>
                    </p>
                    <h3 className="mt-3 font-display text-[22px] font-medium leading-[1.22] tracking-[-0.028em] line-clamp-3">
                      {p.title}
                    </h3>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-medium text-foreground/70 transition-colors group-hover:text-kola">
                      Read article
                      <Arrow />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* FAQ: heading stays put on the left, questions on the right as a hairline accordion */}
      <Section id="faq" tone="white">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Chip>FAQ</Chip>
              <H2 className="mt-5">
                Questions, <Hi>answered.</Hi>
              </H2>
              <Body className="mt-5 max-w-[38ch]">
                The things people ask us most before starting. Can't find yours? Ask us directly and we'll get back to you.
              </Body>
              <button type="button" onClick={() => setContactOpen(true)} className={`${btn.primary} mt-7`}>
                Ask a question
                <Arrow />
              </button>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <ul className={`border-b ${line}`}>
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q} className={`border-t ${line}`}>
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[19px] font-medium leading-snug tracking-[-0.02em] md:text-[21px]"
                      >
                        <span className={`transition-all duration-300 group-hover:translate-x-1 ${isOpen ? "text-kola" : ""}`}>{f.q}</span>
                        <Plus
                          size={22}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45 text-kola" : "text-foreground/60"}`}
                        />
                      </button>
                    </h3>
                    <div
                      id={`faq-${i}`}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className={`overflow-hidden ${isOpen ? "" : "invisible"}`}>
                        <p className="max-w-[60ch] pb-7 pr-10 text-[16px] leading-[26px] text-foreground/65">{f.a}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Closing call to action */}
      <CtaPanel
        chip="Start a project"
        title={
          <>
            Let's build something <Hi dark>worth finding.</Hi>
          </>
        }
        text="Tell us about your business, your goals and your timeline. We'll come back with a clear plan, not a sales pitch."
      >
        <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
          Start your project
          <Arrow />
        </button>
        <a href="mailto:business@kolacommunications.com" className={btn.ghostDark}>
          Email us
        </a>
      </CtaPanel>
    </>
  );
};

export default InsightsFaq;
