import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Container, Eyebrow, Heading, Reveal } from "./ui";

type Platform = { icon: IconType; name: string; color: string };

/* Brand colours so each logo reads as itself. */
const ROW_A: Platform[] = [
  { icon: SiWordpress, name: "WordPress", color: "#21759B" },
  { icon: SiShopify, name: "Shopify", color: "#7AB55C" },
  { icon: SiWoocommerce, name: "WooCommerce", color: "#96588A" },
  { icon: SiWebflow, name: "Webflow", color: "#146EF5" },
  { icon: SiReact, name: "React", color: "#149ECA" },
  { icon: SiNextdotjs, name: "Next.js", color: "#000000" },
  { icon: SiTailwindcss, name: "Tailwind CSS", color: "#06B6D4" },
  { icon: SiNodedotjs, name: "Node.js", color: "#5FA04E" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { icon: SiFigma, name: "Figma", color: "#F24E1E" },
  { icon: SiFramer, name: "Framer", color: "#0055FF" },
  { icon: SiSupabase, name: "Supabase", color: "#3FCF8E" },
];
const ROW_B: Platform[] = [
  { icon: SiGoogleanalytics, name: "Google Analytics", color: "#E37400" },
  { icon: SiGoogleads, name: "Google Ads", color: "#4285F4" },
  { icon: SiGooglesearchconsole, name: "Search Console", color: "#458CF5" },
  { icon: SiGoogletagmanager, name: "Tag Manager", color: "#246FDB" },
  { icon: SiSemrush, name: "Semrush", color: "#FF642D" },
  { icon: SiMeta, name: "Meta Ads", color: "#0467DF" },
  { icon: SiHubspot, name: "HubSpot", color: "#FF7A59" },
  { icon: SiZapier, name: "Zapier", color: "#FF4F00" },
  { icon: SiCanva, name: "Canva", color: "#00C4CC" },
  { icon: SiVercel, name: "Vercel", color: "#000000" },
  { icon: SiCloudflare, name: "Cloudflare", color: "#F38020" },
  { icon: SiPython, name: "Python", color: "#3776AB" },
];

const Row = ({ items, reverse = false }: { items: Platform[]; reverse?: boolean }) => (
  <div className="kola-marquee-wrap fade-edges overflow-hidden py-1.5">
    <ul
      className={`kola-marquee flex w-max gap-3 md:gap-4 ${reverse ? "reverse" : ""}`}
      style={{ ["--marquee-speed" as string]: "55s" }}
    >
      {[...items, ...items].map(({ icon: Icon, name, color }, i) => (
        <li
          key={i}
          aria-hidden={i >= items.length}
          className="r-20 flex shrink-0 items-center gap-3 bg-white border border-black/[0.06] pl-3 pr-5 py-3 md:pl-3.5 md:pr-6 md:py-3.5"
        >
          <span className="r-12 flex h-10 w-10 md:h-11 md:w-11 items-center justify-center bg-[#f4f4f4]">
            <Icon size={22} color={color} aria-hidden="true" />
          </span>
          <span className="whitespace-nowrap text-[15px] md:text-base font-medium text-foreground">{name}</span>
        </li>
      ))}
    </ul>
  </div>
);

const VOICES = [
  {
    quote:
      "Working with Kola Communications has been a game-changer for our business. Their innovative approach to content and design helped us connect more deeply with our audience.",
    name: "Dhairya Shah",
    role: "Content & Design",
  },
  {
    quote:
      "From initial brand strategy to digital execution, Kola delivered beyond expectations. Our organic visibility and qualified leads skyrocketed within months.",
    name: "Aakash Mehta",
    role: "Head of Growth, Zenith Labs",
  },
  {
    quote:
      "The strategic clarity and design finesse Kola brings to the table are unmatched. They transformed our digital presence into our most powerful sales asset.",
    name: "Priya Nair",
    role: "Marketing Director, Horizon Media",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

const PlatformsVoices = () => (
  <>
    <section id="platforms" className="py-20 md:py-28 overflow-hidden">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>Platforms & tools</Eyebrow>
          <Heading className="mt-6 max-w-[18ch]" lead="The platforms" strong="we work with every day." />
          <p className="mt-6 max-w-[52ch] text-[15px] md:text-base leading-relaxed text-foreground/60">
            We pick the stack that suits your business, not the one we happen to know. These are the tools behind the
            sites, stores and campaigns we run.
          </p>
        </Reveal>
      </Container>
      {/* Plain list for search engines and screen readers; the marquees below are decorative copies */}
      <ul className="sr-only">
        {[...ROW_A, ...ROW_B].map((p) => (
          <li key={p.name}>{p.name}</li>
        ))}
      </ul>
      <Reveal className="mt-12 md:mt-16 space-y-3 md:space-y-4" y={20}>
        <div aria-hidden="true">
          <Row items={ROW_A} />
        </div>
        <div aria-hidden="true">
          <Row items={ROW_B} reverse />
        </div>
      </Reveal>
    </section>

    <section id="testimonials" className="py-20 md:py-28">
      <Container>
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>Client words</Eyebrow>
          <Heading className="mt-6" lead="What it's like" strong="to work with us." />
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {VOICES.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.1} className="h-full">
              <figure className="r-20 flex h-full flex-col bg-white border border-black/[0.06] p-7 md:p-9">
                <span className="font-display text-6xl leading-[0.6] text-foreground/15" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-6 mb-8 text-[17px] md:text-lg leading-[1.55] tracking-[-0.01em] text-foreground">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-6 border-t border-black/[0.06]">
                  <span className="keep-round flex h-11 w-11 shrink-0 items-center justify-center bg-foreground text-xs font-semibold text-white">
                    {initials(v.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{v.name}</span>
                    <span className="block text-xs text-foreground/55">{v.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  </>
);

export default PlatformsVoices;
