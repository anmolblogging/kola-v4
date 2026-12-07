import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Hi, Reveal, Section, SectionHeader, line } from "./ui";

type P = { icon: IconType; name: string; color: string };
const p = (icon: IconType, name: string, color: string): P => ({ icon, name, color });

const GROUPS: { title: string; items: P[] }[] = [
  {
    title: "Websites & stores",
    items: [
      p(SiWordpress, "WordPress", "#21759B"),
      p(SiShopify, "Shopify", "#7AB55C"),
      p(SiWoocommerce, "WooCommerce", "#96588A"),
      p(SiWebflow, "Webflow", "#146EF5"),
      p(SiFramer, "Framer", "#0055FF"),
      p(SiFigma, "Figma", "#F24E1E"),
      p(SiCanva, "Canva", "#00C4CC"),
    ],
  },
  {
    title: "Custom builds",
    items: [
      p(SiReact, "React", "#149ECA"),
      p(SiNextdotjs, "Next.js", "#111111"),
      p(SiTailwindcss, "Tailwind CSS", "#06B6D4"),
      p(SiTypescript, "TypeScript", "#3178C6"),
      p(SiNodedotjs, "Node.js", "#5FA04E"),
      p(SiPython, "Python", "#3776AB"),
      p(SiSupabase, "Supabase", "#3FCF8E"),
    ],
  },
  {
    title: "Search & ads",
    items: [
      p(SiGoogleanalytics, "Google Analytics", "#E37400"),
      p(SiGooglesearchconsole, "Search Console", "#458CF5"),
      p(SiGoogletagmanager, "Tag Manager", "#246FDB"),
      p(SiGoogleads, "Google Ads", "#4285F4"),
      p(SiMeta, "Meta Ads", "#0467DF"),
      p(SiSemrush, "Semrush", "#FF642D"),
    ],
  },
  {
    title: "Automation & hosting",
    items: [
      p(SiHubspot, "HubSpot", "#FF7A59"),
      p(SiZapier, "Zapier", "#FF4F00"),
      p(SiVercel, "Vercel", "#111111"),
      p(SiCloudflare, "Cloudflare", "#F38020"),
    ],
  },
];

const ALL = GROUPS.flatMap((g) => g.items);
const INNER = [0, 1, 3, 7, 8, 14, 17, 21].map((i) => ALL[i]);
const OUTER = ALL.filter((x) => !INNER.includes(x)).slice(0, 12);

/* Logos placed evenly on a circle; the ring turns and each logo counter-turns to stay upright. */
const Ring = ({ items, radius, speed, reverse = false }: { items: P[]; radius: number; speed: string; reverse?: boolean }) => (
  <div className={`orbit-ring absolute inset-0 ${reverse ? "reverse" : ""}`} style={{ ["--orbit-speed" as string]: speed }}>
    {items.map(({ icon: Icon, name, color }, i) => {
      const a = (360 / items.length) * i;
      return (
        <span
          key={name}
          className="absolute left-1/2 top-1/2"
          style={{ transform: `translate(-50%, -50%) rotate(${a}deg) translateY(-${radius}cqw) rotate(${-a}deg)` }}
        >
          <span className={`orbit-item r-12 flex h-[11cqw] w-[11cqw] max-h-14 max-w-14 min-h-9 min-w-9 items-center justify-center border ${line} bg-white`}>
            <Icon color={color} className="h-[50%] w-[50%]" />
          </span>
        </span>
      );
    })}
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

export const PlatformsSection = () => (
    <Section id="platforms" tone="grey">
      <SectionHeader
        chip="Platforms & tools"
        title={
          <>
            The platforms we work with <Hi>every day.</Hi>
          </>
        }
        intro="We pick the stack that suits your business, not the one we happen to know."
      />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Orbit: Kola in the middle, the tools around it, drawn straight on the band */}
        <Reveal className="flex justify-center overflow-hidden">
          <div className="orbit relative aspect-square w-full max-w-[320px] sm:max-w-[420px]" aria-hidden="true">
            <span className={`keep-round absolute inset-[11%] border ${line}`} />
            <span className={`keep-round absolute inset-[28%] border ${line}`} />
            <Ring items={OUTER} radius={39} speed="80s" />
            <Ring items={INNER} radius={22} speed="55s" reverse />
            <img
              src="/KolaFavicon.jpg"
              alt=""
              className="r-14 absolute left-1/2 top-1/2 h-[17cqw] w-[17cqw] max-h-[76px] max-w-[76px] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_10px_hsl(246_76%_55%/0.08),0_18px_36px_-12px_hsl(246_76%_55%/0.55)]"
            />
          </div>
        </Reveal>

        {/* The same tools by name, grouped by what we use them for: hairline rows */}
        <Reveal delay={0.08}>
          <dl className={`border-b ${line}`}>
            {GROUPS.map((g) => (
              <div key={g.title} className={`grid grid-cols-1 gap-2.5 border-t ${line} py-5 sm:grid-cols-[170px_1fr] sm:gap-6 md:py-6`}>
                <dt className="font-display text-[18px] font-medium leading-snug tracking-[-0.02em] sm:pt-1">{g.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {g.items.map(({ icon: Icon, name, color }) => (
                      <li key={name} className="r-20 flex items-center gap-2 border border-foreground/[0.1] bg-white py-1.5 pl-2.5 pr-3.5 text-[13.5px] font-medium text-foreground/80">
                        <Icon size={15} color={color} className="shrink-0" aria-hidden="true" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
);

export const TestimonialsSection = () => (
    <Section id="testimonials" tone="grey">
      <SectionHeader
        chip="Client words"
        title={
          <>
            What it's like <Hi>to work with us.</Hi>
          </>
        }
        intro="Long-term partnerships built on clear communication, reliable delivery, and measurable growth across every channel."
      />
      <ul className={`grid grid-cols-1 border-t ${line} md:grid-cols-3`}>
        {VOICES.map((v, i) => (
          <li
            key={v.name}
            className={`${line} py-9 md:py-10 ${i > 0 ? "border-t md:border-l md:border-t-0 md:pl-8 lg:pl-10" : ""} ${
              i < 2 ? "md:pr-8 lg:pr-10" : ""
            }`}
          >
            <Reveal delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col">
                <span className="block h-9 font-display text-[84px] font-semibold leading-[0.85] text-kola" aria-hidden="true">
                  &ldquo;
                </span>
                <blockquote className="mt-6 mb-10 text-[18px] leading-[29px] tracking-[-0.012em] text-foreground/85 lg:text-[19px] lg:leading-[30px]">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-auto">
                  <span className="block text-[15.5px] font-semibold">{v.name}</span>
                  <span className="mt-1 block text-[14px] text-foreground/55">{v.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
);

const PlatformsVoices = () => (
  <>
    <PlatformsSection />
    <TestimonialsSection />
  </>
);

export default PlatformsVoices;
