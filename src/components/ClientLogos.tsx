import { useAnimationFrame } from "framer-motion";
import { useRef, useEffect } from "react";


const SPEED = 100;

interface ClientLogo {
  id?: string | number;
  type?: string;
  image_url?: string;
  alt?: string;
  label?: string;
}

const LOGOS: ClientLogo[] = [
  { type: "image", image_url: "/logos/veena-developers.svg", alt: "Veena Developers" },
  { type: "image", image_url: "/logos/vayu-valves.svg", alt: "Vayu Valves" },
  { type: "image", image_url: "/logos/tazaari.svg", alt: "Tazaari" },
  { type: "image", image_url: "/logos/roy-infra.svg", alt: "Roy Infra" },
  { type: "image", image_url: "/logos/purva-desai.svg", alt: "Purva Desai Company" },
  { type: "image", image_url: "/logos/premier-league-news-now.svg", alt: "Premier League News Now" },
];

const ClientLogos = () => {
  const x = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const halfWidthRef = useRef(0);
  const logos = LOGOS;


  useEffect(() => {
    if (!containerRef.current || logos.length === 0) return;

    const raf = requestAnimationFrame(() => {
      if (containerRef.current) {
        halfWidthRef.current = containerRef.current.scrollWidth / 2;
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [logos]);


  useAnimationFrame((_, delta) => {
    if (halfWidthRef.current === 0) return;

    x.current -= (SPEED * delta) / 1000;

    if (x.current <= -halfWidthRef.current) {
      x.current += halfWidthRef.current;
    }

    if (containerRef.current) {
      containerRef.current.style.transform = `translateX(${x.current}px)`;
    }
  });

  return (
    <section className="py-8 md:py-10 border-b border-border overflow-hidden">
      <div className="section-container px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">

          {/* LEFT — plain, factual proof */}
          <p className="shrink-0 text-center md:text-left text-sm leading-snug text-muted-foreground md:max-w-[200px]">
            Trusted by <span className="text-foreground font-semibold">199+ brands</span> across 6 markets
          </p>

          {/* RIGHT — marquee */}
          <div className="relative flex-1 overflow-hidden w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10" />

            <div
              ref={containerRef}
              className="flex items-center gap-12 whitespace-nowrap"
              style={{ willChange: "transform" }}
            >
              {[...logos, ...logos].map((logo, i) => (
                <div key={i} className="shrink-0 flex items-center">
                  {logo.type === "text" ? (
                    <span className="text-lg md:text-xl font-semibold text-muted-foreground/60">
                      {logo.label}
                    </span>
                  ) : (
                    <img
                      src={logo.image_url}
                      alt={logo.alt}
                      className="h-14 md:h-16 w-auto object-contain opacity-80 grayscale"
                      onError={(e) => {
                        console.warn("Logo failed to load:", logo.image_url);
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ClientLogos;