import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { WP_API_BASE } from "@/components/ProjectsSection";
import { POST_FIELDS, normalizePost, type NormalizedPost, type WPPost } from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";
import { ArrowDot, Container, Eyebrow, Heading, Reveal, btnOnDark, btnPrimary, btnSecondary, arrowNudge } from "./ui";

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

const Meta = ({ p }: { p: NormalizedPost }) => (
  <p className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[12px] text-foreground/50">
    {p.categories[0] && (
      <span className="r-20 max-w-full truncate whitespace-nowrap bg-[#f0f0f0] px-2.5 py-1 text-foreground/70">{p.categories[0]}</span>
    )}
    <time dateTime={p.date} className="shrink-0">
      {p.formattedDate}
    </time>
  </p>
);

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

  const [lead, ...rest] = posts;

  return (
    <>
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Insights: one featured article, two more beside it */}
      <section id="insights" className="py-20 md:py-28">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
            <Reveal className="max-w-[760px]">
              <Eyebrow>Insights</Eyebrow>
              <Heading className="mt-6" lead="Notes on websites," strong="search and growth." />
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/blogs" className={btnSecondary}>
                Read the blog
                <ArrowRight size={15} className={arrowNudge} />
              </Link>
            </Reveal>
          </div>

          {loading || !lead ? (
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 md:gap-6">
              <div className="r-20 animate-pulse bg-white p-3 h-[460px]" />
              <div className="grid gap-4 md:gap-6">
                <div className="r-20 animate-pulse bg-white h-[218px]" />
                <div className="r-20 animate-pulse bg-white h-[218px]" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-4 md:gap-6">
              <Reveal className="h-full">
                <Link
                  to={`/${lead.slug}`}
                  className="group r-20 flex h-full flex-col bg-white border border-black/[0.06] p-2.5 md:p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
                >
                  <div className="r-14 relative aspect-[16/9] overflow-hidden bg-[#e4e4e4]">
                    <img
                      src={lead.img}
                      alt={lead.imgAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-5 pb-3 md:px-4 md:pt-6">
                    <Meta p={lead} />
                    <h3 className="mt-4 font-display text-[22px] md:text-[28px] font-semibold leading-[1.15] tracking-[-0.03em]">
                      {lead.title}
                    </h3>
                    {lead.excerpt && (
                      <p className="mt-3 line-clamp-2 text-[15px] leading-relaxed text-foreground/55">{lead.excerpt}</p>
                    )}
                    <div className="mt-auto pt-6 flex items-center justify-between">
                      <span className="text-sm font-medium">Read article</span>
                      <ArrowDot>
                        <ArrowUpRight size={17} />
                      </ArrowDot>
                    </div>
                  </div>
                </Link>
              </Reveal>

              <div className="grid grid-cols-1 gap-4 md:gap-6">
                {rest.map((p, i) => (
                  <Reveal key={p.slug} delay={0.1 + i * 0.1} className="h-full">
                    <Link
                      to={`/${p.slug}`}
                      className="group r-20 grid h-full grid-cols-1 sm:grid-cols-[42%_1fr] gap-4 sm:gap-5 bg-white border border-black/[0.06] p-2.5 md:p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.3)]"
                    >
                      <div className="r-14 relative aspect-[16/10] sm:aspect-auto sm:h-full min-h-[150px] overflow-hidden bg-[#e4e4e4]">
                        <img
                          src={p.img}
                          alt={p.imgAlt}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="flex flex-col px-2 pb-2 sm:px-0 sm:py-2 sm:pr-3">
                        <Meta p={p} />
                        <h3 className="mt-3 font-display text-lg md:text-[20px] font-semibold leading-snug tracking-[-0.02em] line-clamp-3">
                          {p.title}
                        </h3>
                        <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-medium">
                          Read article
                          <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* FAQ: compact list in one card */}
      <section id="faq" className="py-20 md:py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-14">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
              <Heading className="mt-6" lead="Questions," strong="answered." />
              <div className="r-20 mt-8 bg-white border border-black/[0.06] p-6 md:p-7">
                <p className="font-display text-lg font-semibold tracking-[-0.02em]">Still have a question?</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/55">
                  Ask us directly and we will get back to you.
                </p>
                <button type="button" onClick={() => setContactOpen(true)} className={`${btnPrimary} mt-5`}>
                  Ask a question
                  <ArrowRight size={15} className={arrowNudge} />
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="r-20 overflow-hidden bg-white border border-black/[0.06]">
                {FAQS.map((f, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={f.q} className={i > 0 ? "border-t border-black/[0.06]" : ""}>
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-${i}`}
                          onClick={() => setOpen(isOpen ? -1 : i)}
                          className="flex w-full items-center justify-between gap-5 px-5 py-4 md:px-7 md:py-[18px] text-left text-[15px] md:text-[16.5px] font-medium leading-snug transition-colors hover:bg-[#fafafa]"
                        >
                          {f.q}
                          <span
                            className={`keep-round flex h-8 w-8 shrink-0 items-center justify-center transition-all duration-300 ${
                              isOpen ? "bg-foreground text-white rotate-45" : "bg-[#f0f0f0] text-foreground"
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
                        <p className="overflow-hidden px-5 md:px-7 pr-16 text-[14.5px] leading-relaxed text-foreground/60">
                          <span className="block pb-5">{f.a}</span>
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Closing call to action */}
      <section className="pb-20 md:pb-28">
        <Container>
          <Reveal>
            <div className="r-20 relative overflow-hidden bg-foreground px-7 py-16 sm:px-12 md:px-16 md:py-24 text-white text-center flex flex-col items-center">
              <Eyebrow light>Start a project</Eyebrow>
              <h2 className="mt-7 max-w-[15ch] font-display text-[clamp(2.4rem,6vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                Have a project in mind? Let's talk.
              </h2>
              <p className="mt-6 max-w-[46ch] text-[15px] md:text-base leading-relaxed text-white/55">
                Tell us where you are and where you want to be. We'll come back with a clear plan, not a sales pitch.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={() => setContactOpen(true)} className={btnOnDark}>
                  Start your project
                  <ArrowRight size={15} className={arrowNudge} />
                </button>
                <Link
                  to="/projects"
                  className="r-20 inline-flex items-center justify-center gap-2.5 border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/60"
                >
                  See our work
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
};

export default InsightsFaq;
