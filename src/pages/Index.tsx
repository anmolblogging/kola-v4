import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";

import CustomCursor from "@/components/CustomCursor";
import SectionSkeleton from "@/components/SectionSkeleton";

/* The Kola robot hero is parked, not deleted — swap PendulumHero for MainframeHero to restore it.
   The older homepage sections (AboutSection, ServicesSection, …) are still used on other pages. */
import PendulumHero from "@/components/PendulumHero";
const TrustIntro = lazy(() => import("@/components/home/TrustIntro"));
const WhyKola = lazy(() => import("@/components/home/WhyKola"));
const ServicePillars = lazy(() => import("@/components/home/ServicePillars"));
const SelectedWork = lazy(() => import("@/components/home/SelectedWork"));
const ProcessPlans = lazy(() => import("@/components/home/ProcessPlans"));
const PlatformsSection = lazy(() => import("@/components/home/PlatformsVoices").then((m) => ({ default: m.PlatformsSection })));
const TestimonialsSection = lazy(() => import("@/components/home/PlatformsVoices").then((m) => ({ default: m.TestimonialsSection })));
const InsightsFaq = lazy(() => import("@/components/home/InsightsFaq"));
const CTAFooter = lazy(() => import("@/components/CTAFooter"));

const SectionLoader = () => <SectionSkeleton />;

const Index = () => {
  return (
    <div className="home-grey min-h-screen bg-background">

      <Helmet>
        <title>Kola Communications | Website & Digital Marketing Agency</title>
        <meta
          name="description"
          content="Kola Communications — WordPress websites, Shopify stores, custom coded web solutions, SEO, AEO, social media and lead generation. Trusted by brands worldwide."
        />
        <meta
          name="keywords"
          content="Kola Communications, Kola Communications Website, Website Development Agency Mumbai, WordPress Website Development India, Shopify Website Development India, Custom Coded Website India, Digital Marketing Agency Mumbai, SEO Agency Mumbai, AEO Agency India, Social Media Agency Mumbai, Lead Generation Agency India, Website Design Agency India, Kola Agency Mumbai, Web Development Company India, WordPress Development Company Mumbai, Shopify Store Development India, Custom Website Design India, SEO Services India, AEO Services India, Social Media Marketing Mumbai, Lead Generation Services India, Digital Solutions Agency Mumbai, Website Agency India, Kola Communications Services, Kola Communications Portfolio"
        />
        <meta property="og:title" content="Kola Communications | Website & Digital Marketing Agency" />
        <meta
          property="og:description"
          content="Kola Communications — WordPress websites, Shopify stores, custom coded web solutions, SEO, AEO, social media and lead generation. Trusted by brands worldwide."
        />
        <meta property="og:url" content="https://kolacommunications.com" />
        <meta property="og:image" content="https://kolacommunications.com/KolaFavicon.jpg" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://kolacommunications.com" />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "ProfessionalService"],
            "name": "Kola Communications",
            "url": "https://kolacommunications.com",
            "logo": "https://kolacommunications.com/KolaLogo.jpg",
            "image": "https://kolacommunications.com/KolaFavicon.jpg",
            "description": "Kola Communications is a Mumbai-based website and digital marketing agency specialising in WordPress, Shopify, custom coded development, SEO, AEO, social media and lead generation.",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Mumbai",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            },
            "areaServed": [
              { "@type": "Country", "name": "India" },
              { "@type": "Country", "name": "Australia" },
              { "@type": "Country", "name": "United Kingdom" },
              { "@type": "Country", "name": "United Arab Emirates" },
              { "@type": "Country", "name": "United States" }
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Digital Marketing & Website Services",
              "itemListElement": [
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "WordPress Website Development" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Shopify Store Development" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Custom Coded Website Development" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "SEO" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AEO & GEO" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Social Media Marketing" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Lead Generation" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Content Writing" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "AI Automation" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Mobile App Development" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Performance Marketing" }},
                { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Brand Identity & Design" }}
              ]
            },
            "sameAs": [
              "https://www.linkedin.com/company/kolacommunications",
              "https://www.instagram.com/kolacommunications",
              "https://www.facebook.com/kolacommunications"
            ]
          })}
        </script>
      </Helmet>

      <CustomCursor />

      <main className="relative overflow-x-clip">
        <PendulumHero />

        <Suspense fallback={<SectionLoader />}>
          <TrustIntro />
          <WhyKola />
          <ServicePillars />
          <PlatformsSection />
          <SelectedWork />
          <ProcessPlans />
          <TestimonialsSection />
          <InsightsFaq />
        </Suspense>
      </main>

      <Suspense fallback={<SectionLoader />}>
        <CTAFooter hideHeading />
      </Suspense>
    </div>
  );
};

export default Index;