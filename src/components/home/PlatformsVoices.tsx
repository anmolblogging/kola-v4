import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import { Body, Reveal, Section, SectionHeader } from "./ui";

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
    <Section id="platforms" className="!pt-0">
      <SectionHeader
        eyebrow="Platforms & tools"
        title="The platforms we work with every day."
        aside={
          <Body>
            We pick the stack that suits your business, not the one we happen to know. These are the tools behind the
            sites, stores and campaigns we run.
          </Body>
        }
      />
      <Reveal>
        <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {PLATFORMS.map(({ icon: Icon, name }) => (
            <li
              key={name}
              className="r-14 group flex flex-col items-center justify-center gap-3 border border-foreground/15 px-2 py-6 md:py-7 text-center transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-[#ebebeb]"
            >
              <Icon size={28} aria-hidden="true" />
              <span className="text-[13px] md:text-[14px] font-semibold leading-tight">{name}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>

    <Section id="testimonials" className="!pt-0">
      <SectionHeader eyebrow="Client words" title="What it's like to work with us." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VOICES.map((v, i) => (
          <Reveal key={v.name} delay={i * 0.08} className="h-full">
            <figure className="r-20 flex h-full flex-col border border-foreground p-8">
              <span className="font-display text-[56px] font-extrabold leading-[0.5]" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="mt-6 mb-8 text-[18px] font-medium leading-[28px] tracking-[-0.01em]">{v.quote}</blockquote>
              <figcaption className="mt-auto border-t border-foreground/20 pt-5">
                <span className="block text-[15px] font-bold">{v.name}</span>
                <span className="mt-0.5 block text-[14px] text-foreground/60">{v.role}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  </>
);

export default PlatformsVoices;
