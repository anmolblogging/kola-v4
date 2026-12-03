import {
  SiWordpress, SiWoocommerce, SiShopify, SiWebflow, SiReact, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiTypescript, SiFigma, SiVercel, SiCloudflare, SiGoogleanalytics, SiGoogleads,
  SiGooglesearchconsole, SiGoogletagmanager, SiSemrush, SiMeta, SiHubspot, SiZapier, SiCanva,
  SiFramer, SiSupabase, SiPython,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Hi, Reveal, Section, SectionHeader, Tray } from "./ui";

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
          <span className="orbit-item r-14 flex h-[11cqw] w-[11cqw] max-h-14 max-w-14 min-h-9 min-w-9 items-center justify-center bg-white shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)]">
            <Icon color={color} className="h-[52%] w-[52%]" />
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
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-2 md:gap-3">
            {/* Orbit: Kola in the middle, the tools around it */}
            <div className="r-20 kola-panel flex items-center justify-center overflow-hidden p-4 md:p-6" aria-hidden="true">
              <div className="orbit relative aspect-square w-full max-w-[520px]">
                <span className="keep-round absolute inset-[11%] border border-white/15" />
                <span className="keep-round absolute inset-[28%] border border-white/15" />
                <Ring items={OUTER} radius={39} speed="80s" />
                <Ring items={INNER} radius={22} speed="55s" reverse />
                <img
                  src="/KolaFavicon.jpg"
                  alt=""
                  className="r-20 absolute left-1/2 top-1/2 h-[17cqw] w-[17cqw] max-h-24 max-w-24 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_0_10px_rgba(255,255,255,0.06),0_20px_40px_-10px_hsl(246_76%_55%/0.8)]"
                />
              </div>
            </div>

            {/* The same tools by name, grouped by what we use them for */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
              {GROUPS.map((g) => (
                <div key={g.title} className="r-20 bg-white card-shadow p-5 md:p-6">
                  <h3 className="font-display text-[18px] font-medium tracking-[-0.02em]">{g.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map(({ icon: Icon, name, color }) => (
                      <li
                        key={name}
                        className="r-20 flex items-center gap-2 bg-[#f4f4f7] py-1.5 pl-2 pr-3 text-[13.5px] font-medium text-foreground/80"
                      >
                        <span className="keep-round flex h-6 w-6 items-center justify-center bg-white">
                          <Icon size={13} color={color} aria-hidden="true" />
                        </span>
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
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
