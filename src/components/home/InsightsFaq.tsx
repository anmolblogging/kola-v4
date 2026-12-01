import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { WP_API_BASE } from "@/components/ProjectsSection";
import { POST_FIELDS, normalizePost, type NormalizedPost, type WPPost } from "@/components/BlogSection";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow, Heading, Reveal, btnOnDark, btnPrimary, btnSecondary, arrowNudge } from "./ui";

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
      <section id="insights" className="py-20 md:py-28 border-t border-border">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
            <Reveal className="max-w-[760px]">
              <Eyebrow n="08">Insights</Eyebrow>
              <Heading className="mt-6" lead="Notes on websites, search" strong="and growth." />
            </Reveal>
            <Reveal delay={0.1}>
              <Link to="/blogs" className={btnSecondary}>
                Read the blog
                <ArrowRight size={15} className={arrowNudge} />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {loading
              ? [0, 1, 2].map((i) => (
                  <div key={i} className="animate-pulse bg-white border border-border">
                    <div className="aspect-[16/10] bg-foreground/[0.06]" />
                    <div className="p-6 space-y-3">
                      <div className="h-4 w-1/3 bg-foreground/[0.05]" />
                      <div className="h-5 w-full bg-foreground/[0.06]" />
                      <div className="h-5 w-2/3 bg-foreground/[0.06]" />
                    </div>
                  </div>
                ))
              : posts.map((p, i) => (
                  <Reveal key={p.slug} delay={i * 0.08} className="h-full">
                    <Link to={`/${p.slug}`} className="group flex h-full flex-col bg-white border border-border">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={p.img}
                          alt={p.imgAlt}
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-6 md:p-7">
                        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                          <time dateTime={p.date}>{p.formattedDate}</time>
                          {p.categories[0] && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{p.categories[0]}</span>
                            </>
                          )}
                        </p>
                        <h3 className="mt-4 text-lg md:text-[19px] font-semibold leading-snug tracking-[-0.01em] line-clamp-3">
                          {p.title}
                        </h3>
                        <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                          Read article
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-28 border-t border-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-20">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <Eyebrow n="09">FAQ</Eyebrow>
              <Heading className="mt-6" lead="Questions," strong="answered." />
              <p className="mt-6 max-w-[36ch] text-[15px] leading-relaxed text-muted-foreground">
                Can't find what you're looking for? Ask us directly and we will get back to you.
              </p>
              <button type="button" onClick={() => setContactOpen(true)} className={`${btnPrimary} mt-8`}>
                Ask a question
                <ArrowRight size={15} className={arrowNudge} />
              </button>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="border-t border-foreground/15">
                {FAQS.map((f, i) => {
                  const isOpen = open === i;
                  return (
                    <li key={f.q} className="border-b border-foreground/15">
                      <h3>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-${i}`}
                          onClick={() => setOpen(isOpen ? -1 : i)}
                          className="flex w-full items-start justify-between gap-6 py-5 md:py-6 text-left text-[16px] md:text-lg font-medium leading-snug"
                        >
                          {f.q}
                          <Plus
                            size={20}
                            className={`mt-0.5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                          />
                        </button>
                      </h3>
                      <div
                        id={`faq-${i}`}
                        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <p className="overflow-hidden pr-10 text-[15px] leading-relaxed text-muted-foreground">
                          <span className="block pb-6">{f.a}</span>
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
            <div className="relative overflow-hidden bg-foreground px-7 py-14 sm:px-12 md:px-16 md:py-20 text-white">
              <img
                src="/KolaFavicon.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 w-48 md:w-72 opacity-[0.07] grayscale"
              />
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50">Start a project</p>
              <h2 className="mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Have a project in mind? Let's talk.
              </h2>
              <p className="mt-6 max-w-[46ch] text-[15px] md:text-base leading-relaxed text-white/60">
                Tell us where you are and where you want to be. We'll come back with a clear plan, not a sales pitch.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={() => setContactOpen(true)} className={btnOnDark}>
                  Start your project
                  <ArrowRight size={15} className={arrowNudge} />
                </button>
                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2.5 border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-white/60"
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
