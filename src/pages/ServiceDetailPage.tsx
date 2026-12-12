import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import CustomCursor from "@/components/CustomCursor";
import CTAFooter from "@/components/CTAFooter";
import ContactForm from "@/components/ContactForm";
import NotFound from "@/pages/NotFound";
import {
  Arrow,
  Body,
  Chip,
  CtaPanel,
  H2,
  Hi,
  PageHero,
  Reveal,
  Section,
  SectionHeader,
  TextLink,
  btn,
  line,
  lineDark,
} from "@/components/home/ui";
import { SITE_URL, areaServed, getServiceBySlug, processSteps, servicePath, services } from "@/data/services";

/* One template for all nine dedicated service pages: /services/<slug> */
const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [contactOpen, setContactOpen] = useState(false);
  const service = getServiceBySlug(slug);

  if (!service) return <NotFound />;

  const url = `${SITE_URL}${servicePath(service)}`;
  const others = services.filter((s) => s.slug !== service.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.summary,
        url,
        provider: { "@type": "ProfessionalService", name: "Kola Communications", url: SITE_URL },
        areaServed,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title}: what's included`,
          itemListElement: service.deliverables.map((d) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: d },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{service.seoTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={service.seoTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <meta property="og:url" content={url} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <CustomCursor />
      <ContactForm open={contactOpen} onClose={() => setContactOpen(false)} />

      <main className="overflow-x-clip">
        {/* Hero */}
        <PageHero chip="Services" title={service.title} intro={service.summary}>
          <button type="button" onClick={() => setContactOpen(true)} className={btn.primary}>
            Book a free call
            <Arrow />
          </button>
          <Link to="/services" className="inline-flex h-12 items-center px-2">
            <TextLink>All services</TextLink>
          </Link>
        </PageHero>

        {/* What's included: sticky heading, hairline list */}
        <Section id="included" tone="white">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal className="lg:sticky lg:top-32 lg:self-start">
              <Chip>What's included</Chip>
              <H2 className="mt-5">
                What you get <Hi>with this service.</Hi>
              </H2>
              <Body className="mt-5 max-w-[38ch]">
                The core work we take on. The exact scope is agreed with you before we start.
              </Body>
            </Reveal>

            <Reveal delay={0.1}>
              <ol className={`border-b ${line}`}>
                {service.deliverables.map((item, i) => (
                  <li key={item} className={`grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-3 border-t ${line} py-5 md:grid-cols-[4rem_minmax(0,1fr)] md:py-6`}>
                    <span className="font-display text-[14px] font-medium tabular-nums text-kola">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[19px] font-medium leading-[1.25] tracking-[-0.02em] md:text-[23px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>

        {/* Approach + tools */}
        <Section id="approach">
          <Reveal className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div>
              <Chip>Our approach</Chip>
              <H2 className="mt-5 max-w-[16ch]">{service.tagline}</H2>
            </div>
            <div className="lg:pt-9">
              <Body className="max-w-[52ch]">{service.description}</Body>
            </div>
          </Reveal>

          <Reveal className={`mt-12 grid grid-cols-1 gap-5 border-t ${line} pt-8 md:mt-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16`}>
            <h3 className="font-display text-[22px] font-medium leading-[1.15] tracking-[-0.03em] md:text-[26px]">
              Tools and platforms
            </h3>
            <ul className="flex flex-wrap gap-2" aria-label={`Tools and platforms for ${service.title}`}>
              {service.tools.map((t) => (
                <li key={t} className="r-20 border border-foreground/15 px-3 py-1.5 text-[13.5px] text-foreground/75">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* How we work */}
        <Section id="process" tone="dark">
          <SectionHeader
            dark
            chip="How we work"
            title={
              <>
                A simple process, <Hi dark>with no surprises.</Hi>
              </>
            }
          />
          <Reveal>
            <ol className={`grid grid-cols-1 border-t ${lineDark} sm:grid-cols-2 lg:grid-cols-4`}>
              {processSteps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <li
                    key={s.title}
                    className={[
                      `py-8 lg:py-10 ${lineDark}`,
                      i < 3 ? "border-b" : "",
                      i >= 2 ? "sm:border-b-0" : "",
                      "lg:border-b-0",
                      i % 2 === 1 ? "sm:border-l sm:pl-8" : "sm:pr-8",
                      i > 0 ? "lg:border-l lg:pl-8" : "",
                      i < 3 ? "lg:pr-8" : "lg:pr-0",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/50">Step {i + 1}</span>
                      <Icon size={20} strokeWidth={1.7} className="text-kola-dark" aria-hidden="true" />
                    </div>
                    <h3 className="mt-8 font-display text-[28px] font-medium leading-none tracking-[-0.035em] md:text-[32px]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[30ch] text-[15px] leading-[23px] text-white/65">{s.desc}</p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </Section>

        {/* More services */}
        <Section id="more-services" tone="white" label="More services">
          <SectionHeader
            chip="More services"
            title={
              <>
                Everything else <Hi>we can take on.</Hi>
              </>
            }
            action={
              <Link to="/services">
                <TextLink>View all services</TextLink>
              </Link>
            }
          />
          <Reveal>
            <ul className={`grid grid-cols-1 border-b ${line} md:grid-cols-2 md:gap-x-16`}>
              {others.map((s) => {
                const Icon = s.icon;
                return (
                  <li key={s.slug} className={`border-t ${line} transition-colors duration-300 hover:border-foreground/40`}>
                    <Link to={servicePath(s)} className="group flex items-center gap-4 py-5">
                      <Icon size={20} strokeWidth={1.7} className="shrink-0 text-kola" aria-hidden="true" />
                      <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-1">
                        <span className="block font-display text-[19px] font-medium leading-[1.2] tracking-[-0.025em] md:text-[21px]">
                          {s.title}
                        </span>
                        <span className="mt-1 block text-[14px] leading-[21px] text-foreground/60">{s.tagline}</span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        strokeWidth={1.6}
                        aria-hidden="true"
                        className="shrink-0 text-foreground/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-kola"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </Section>

        {/* Closing call to action */}
        <CtaPanel
          title="Let's talk about your project."
          text="Tell us what you need and we will come back with a clear plan. The first discovery call is free."
        >
          <button type="button" onClick={() => setContactOpen(true)} className={btn.light}>
            Book a free call
            <Arrow />
          </button>
          <Link to="/projects" className={btn.ghostDark}>
            See our work
          </Link>
        </CtaPanel>
      </main>

      <CTAFooter hideHeading />
    </div>
  );
};

export default ServiceDetailPage;
