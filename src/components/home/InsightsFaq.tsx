import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { WP_API_BASE } from "@/components/ProjectsSection";
import { POST_FIELDS, normalizePost, type NormalizedPost, type WPPost } from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";
import { Arrow, Body, Chip, H2, Hi, Reveal, Section, SectionHeader, btn } from "./ui";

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

      {/* Insights */}
      <Section id="insights">
        <SectionHeader
          chip="Insights"
          title={
            <>
              Notes on websites, <Hi>search and growth.</Hi>
            </>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {loading
            ? [0, 1, 2].map((i) => (
                <div key={i} className="r-20 animate-pulse bg-white p-2.5">
                  <div className="r-14 aspect-[16/10] bg-black/[0.05]" />
                  <div className="mx-2.5 mt-5 h-4 w-24 bg-black/[0.05]" />
                  <div className="mx-2.5 mt-3 mb-3 h-6 w-3/4 bg-black/[0.05]" />
                </div>
              ))
            : posts.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.08} className={`h-full ${i === 2 ? "sm:hidden lg:block" : ""}`}>
                  <Link
                    to={`/${p.slug}`}
                    className="r-20 group flex h-full flex-col bg-white card-shadow p-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_48px_-28px_rgba(16,16,24,0.35)]"
                  >
                    <div className="r-14 relative aspect-[16/10] overflow-hidden bg-[#e6e6e8]">
                      <img
                        src={p.img}
                        alt={p.imgAlt}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                      <p className="flex items-center gap-2 text-[12.5px] text-foreground/55">
                        {p.categories[0] && (
                          <span className="r-20 max-w-[60%] truncate bg-kola-soft px-2.5 py-1 font-medium text-kola">{p.categories[0]}</span>
                        )}
                        <time dateTime={p.date} className="shrink-0">
                          {p.formattedDate}
                        </time>
                      </p>
                      <h3 className="mt-3 font-display text-[20px] font-medium leading-[1.25] tracking-[-0.025em] line-clamp-3">
                        {p.title}
                      </h3>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[14px] font-medium text-foreground/70 transition-colors group-hover:text-kola">
                        Read article
                        <Arrow />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
        </div>
        <Reveal className="mt-8 flex justify-center">
          <Link to="/blogs" className={btn.dark}>
            Read the blog
            <Arrow />
          </Link>
        </Reveal>
      </Section>

      {/* FAQ: heading stays put on the left, questions on the right */}
      <Section id="faq">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <Chip>FAQ</Chip>
            <H2 className="mt-5">
              Questions, <Hi>answered.</Hi>
            </H2>
            <Body className="mt-4 max-w-[38ch]">
              The things people ask us most before starting. Can't find yours? Ask us directly and we'll get back to you.
            </Body>
            <button type="button" onClick={() => setContactOpen(true)} className={`${btn.primary} mt-7`}>
              Ask a question
              <Arrow />
            </button>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="flex flex-col gap-2">
              {FAQS.map((f, i) => {
                const isOpen = open === i;
                return (
                  <li key={f.q} className="r-20 bg-white card-shadow">
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-center justify-between gap-5 px-5 py-4 md:px-6 text-left text-[16px] font-medium leading-snug tracking-[-0.01em]"
                      >
                        {f.q}
                        <span
                          className={`keep-round flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ${
                            isOpen ? "rotate-45 bg-kola text-white" : "bg-[#f3f3f5] text-foreground"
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
                        <p className="px-5 pb-5 pr-14 md:px-6 md:pr-16 text-[15px] leading-[24px] text-foreground/65">{f.a}</p>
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
      <Section className="!pb-20 md:!pb-28">
        <Reveal>
          <div className="r-28 kola-panel flex flex-col items-center px-6 py-16 text-center text-white md:px-16 md:py-24">
            <Chip dark>Start a project</Chip>
            <H2 className="mt-5 max-w-[16ch] !text-[clamp(2.4rem,5.6vw,4.5rem)]">Let's build something worth finding.</H2>
            <Body dark className="mt-5 max-w-[46ch]">
              Tell us about your business, your goals and your timeline. We'll come back with a clear plan, not a sales pitch.
            </Body>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
                Start your project
                <Arrow />
              </button>
              <a href="mailto:business@kolacommunications.com" className={btn.ghostDark}>
                Email us
              </a>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
};

export default InsightsFaq;
