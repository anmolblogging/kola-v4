import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { WP_API_BASE } from "@/components/ProjectsSection";
import { POST_FIELDS, normalizePost, type NormalizedPost, type WPPost } from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";
import { Body, Eyebrow, H2, Reveal, Section, SectionHeader, TextLink, btn, BtnChip } from "./ui";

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

      {/* Insights: same card pattern as the work grid */}
      <Section id="insights" className="!pt-0">
        <SectionHeader
          eyebrow="Insights"
          title="Notes on websites, search and growth."
          aside={
            <Link to="/blogs">
              <TextLink>Read the blog</TextLink>
            </Link>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {loading
            ? [0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="r-14 aspect-[16/10] bg-foreground/[0.06]" />
                  <div className="mt-5 h-5 w-24 bg-foreground/[0.06]" />
                  <div className="mt-3 h-6 w-3/4 bg-foreground/[0.06]" />
                </div>
              ))
            : posts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08} className={`h-full ${i === 2 ? "sm:hidden lg:block" : ""}`}>
                  <Link to={`/${p.slug}`} className="group flex h-full flex-col">
                    <div className="r-14 relative aspect-[16/10] overflow-hidden border border-foreground bg-[#ddd]">
                      <img
                        src={p.img}
                        alt={p.imgAlt}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                    <p className="mt-5 flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground/55">
                      {p.categories[0] && <span className="truncate">{p.categories[0]}</span>}
                      {p.categories[0] && <span aria-hidden="true">·</span>}
                      <time dateTime={p.date} className="shrink-0">
                        {p.formattedDate}
                      </time>
                    </p>
                    <h3 className="mt-3 font-display text-[22px] font-bold leading-[1.2] tracking-[-0.03em] line-clamp-3">
                      {p.title}
                    </h3>
                    <span className="mt-auto pt-4 flex items-center justify-between border-b border-foreground/20 pb-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-foreground/55 transition-colors group-hover:text-foreground">
                      Read article
                      <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
        </div>
      </Section>

      {/* FAQ: heading on the left, hairline list on the right */}
      <Section id="faq" className="!pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>FAQ</Eyebrow>
            <H2 className="mt-4">Frequently asked questions</H2>
            <Body className="mt-5 max-w-[36ch]">Can't find your answer? Ask us directly and we'll get back to you.</Body>
            <button type="button" onClick={() => setContactOpen(true)} className={`${btn.dark} mt-8`}>
              Ask a question
              <BtnChip on="dark" />
            </button>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="border-t border-foreground">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q} className="border-b border-foreground/20">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-center justify-between gap-6 py-5 text-left text-[17px] font-semibold leading-[24px] tracking-[-0.01em]"
                      >
                        {f.q}
                        <span
                          className={`keep-round flex h-9 w-9 shrink-0 items-center justify-center border border-foreground transition-all duration-300 ${
                            isOpen ? "rotate-45 bg-foreground text-[#ebebeb]" : ""
                          }`}
                        >
                          <Plus size={16} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-${i}`}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <Body className="pb-5 pr-14">{f.a}</Body>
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
      <Section className="!pt-0">
        <Reveal>
          <div className="r-20 bg-foreground px-6 py-16 sm:px-12 md:px-16 md:py-20 text-[#ebebeb]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 lg:items-end">
              <div>
                <Eyebrow dark>Contact</Eyebrow>
                <H2 className="mt-4 max-w-[14ch]">Let's build something worth finding.</H2>
              </div>
              <div>
                <Body dark>
                  Tell us about your business, your goals and your timeline. We'll come back with a clear plan, not a
                  sales pitch.
                </Body>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
                    Start your project
                    <BtnChip on="light" />
                  </button>
                  <a
                    href="mailto:business@kolacommunications.com"
                    className="r-20 inline-flex h-12 items-center border border-white/25 px-5 text-[15px] font-semibold transition-colors hover:border-white"
                  >
                    Email us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
};

export default InsightsFaq;
