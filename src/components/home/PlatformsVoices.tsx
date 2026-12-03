import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import { Hi, Reveal, Section, SectionHeader, Tray } from "./ui";

const PLATFORMS = [
  { icon: SiWordpress, name: "WordPress" },
  { icon: SiShopify, name: "Shopify" },
  { icon: SiWoocommerce, name: "WooCommerce" },
  { icon: SiWebflow, name: "Webflow" },
  { icon: SiFramer, name: "Framer" },
  { icon: SiFigma, name: "Figma" },
  { icon: SiReact, name: "React" },
  { icon: SiNextdotjs, name: "Next.js" },
  { icon: SiTailwindcss, name: "Tailwind CSS" },
  { icon: SiTypescript, name: "TypeScript" },
  { icon: SiNodedotjs, name: "Node.js" },
  { icon: SiPython, name: "Python" },
  { icon: SiGoogleanalytics, name: "Google Analytics" },
  { icon: SiGooglesearchconsole, name: "Search Console" },
  { icon: SiGoogletagmanager, name: "Tag Manager" },
  { icon: SiGoogleads, name: "Google Ads" },
  { icon: SiMeta, name: "Meta Ads" },
  { icon: SiSemrush, name: "Semrush" },
  { icon: SiHubspot, name: "HubSpot" },
  { icon: SiZapier, name: "Zapier" },
  { icon: SiSupabase, name: "Supabase" },
  { icon: SiVercel, name: "Vercel" },
  { icon: SiCloudflare, name: "Cloudflare" },
  { icon: SiCanva, name: "Canva" },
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

const PlatformsVoices = () => (
  <>
    <Section id="platforms">
      <SectionHeader
        chip="Platforms & tools"
        title={
          <>
            The platforms we work with <Hi>every day.</Hi>
          </>
        }
        intro="We pick the stack that suits your business, not the one we happen to know."
      />
      <Reveal>
        <Tray>
          <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
            {PLATFORMS.map(({ icon: Icon, name }) => (
              <li
                key={name}
                className="r-20 group flex flex-col items-center justify-center gap-3 bg-white card-shadow px-2 py-6 md:py-7 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <Icon size={28} aria-hidden="true" className="text-foreground/80 transition-colors duration-300 group-hover:text-kola" />
                <span className="text-[13px] md:text-[14px] font-medium leading-tight text-foreground/75">{name}</span>
              </li>
            ))}
          </ul>
        </Tray>
      </Reveal>
    </Section>

    <Section id="testimonials">
      <SectionHeader
        chip="Client words"
        title={
          <>
            What it's like <Hi>to work with us.</Hi>
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
        {VOICES.map((v, i) => (
          <Reveal key={v.name} delay={i * 0.08} className="h-full">
            <figure className="r-20 flex h-full flex-col bg-white card-shadow p-7 md:p-8">
              <span className="font-display text-[64px] font-semibold leading-[0.5] text-kola" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-5 mb-8 text-[17px] leading-[27px] tracking-[-0.01em] text-foreground/85">{v.quote}</blockquote>
              <figcaption className="mt-auto flex items-center gap-3 border-t border-black/[0.06] pt-5">
                <span className="keep-round flex h-10 w-10 shrink-0 items-center justify-center bg-kola-soft text-[13px] font-semibold text-kola">
                  {v.name.split(" ").map((w) => w[0]).join("")}
                </span>
                <span>
                  <span className="block text-[15px] font-semibold">{v.name}</span>
                  <span className="block text-[13px] text-foreground/55">{v.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  </>
);

export default PlatformsVoices;
