import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import { Container, Eyebrow, Heading, Reveal } from "./ui";

const PLATFORMS = [
  { icon: SiWordpress, name: "WordPress" },
  { icon: SiWoocommerce, name: "WooCommerce" },
  { icon: SiShopify, name: "Shopify" },
  { icon: SiWebflow, name: "Webflow" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiVercel, name: "Vercel" },
  { icon: SiCloudflare, name: "Cloudflare" },
  { icon: SiGoogleanalytics, name: "Google Analytics" },
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiGooglesearchconsole, name: "Search Console" },
  { icon: SiGoogletagmanager, name: "Tag Manager" },
  { icon: SiSemrush, name: "Semrush" },
  { icon: SiMeta, name: "Meta Ads" },
  { icon: SiHubspot, name: "HubSpot" },
  { icon: SiZapier, name: "Zapier" },
  { icon: SiCanva, name: "Canva" },
  { icon: SiFramer, name: "Framer" },
  { icon: SiSupabase, name: "Supabase" },
  { icon: SiPython, name: "Python" },
];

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
    <section id="platforms" className="py-20 md:py-28 border-t border-border">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
          <Reveal>
            <Eyebrow n="06">Platforms & tools</Eyebrow>
            <Heading className="mt-6" lead="The platforms" strong="we work with every day." />
            <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-muted-foreground">
              We pick the stack that suits your business, not the one we happen to know. These are the tools behind
              the sites, stores and campaigns we run.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="grid grid-cols-3 sm:grid-cols-4 gap-px bg-border border border-border">
              {PLATFORMS.map(({ icon: Icon, name }) => (
                <li
                  key={name}
                  className="group flex flex-col items-center justify-center gap-3 bg-white px-2 py-6 md:py-7 text-center"
                >
                  <Icon
                    size={26}
                    aria-hidden="true"
                    className="text-foreground/70 transition-colors group-hover:text-foreground"
                  />
                  <span className="text-[12px] md:text-[13px] font-medium leading-tight text-foreground/75">{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>

    <section id="testimonials" className="py-20 md:py-28 border-t border-border">
      <Container>
        <Reveal className="max-w-[760px]">
          <Eyebrow n="07">Client words</Eyebrow>
          <Heading className="mt-6" lead="What it's like" strong="to work with us." />
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {VOICES.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col bg-white border border-border p-7 md:p-8">
                <span className="font-display text-5xl leading-none text-foreground/20" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-4 mb-8 text-[17px] md:text-lg leading-[1.55] text-foreground">{v.quote}</blockquote>
                <figcaption className="mt-auto pt-6 flex items-center gap-3 border-t border-border">
                  <span className="keep-round flex h-10 w-10 shrink-0 items-center justify-center bg-foreground text-xs font-semibold text-white">
                    {initials(v.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{v.name}</span>
                    <span className="block text-xs text-muted-foreground">{v.role}</span>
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
