# Kola site design: OPEN layout, no boxes

The owner rejected the previous "boxed" look (white rounded cards, soft shadows, grey trays,
rounded dark panels). Everything must now sit directly on full-width bands.

## Hard rules
- NO cards, trays, panels or shadows around groups of content. Do not use: `card-shadow`,
  `Tray`, `Card`, `r-28`, `r-20` on containers, `bg-white` rounded blocks, `shadow-*` on content.
- A section is a full-width band: `<Section tone="grey" | "white" | "dark">` from `./ui`
  (dark = full-bleed indigo-black, text white). Alternate tones down the page so neighbouring
  sections differ; never two dark bands in a row.
- Structure comes from whitespace, big type, and 1px hairlines: use the exported `line`
  (`border-foreground/[0.12]`) on grey/white bands and `lineDark` on dark bands.
  Lists and grids of items = rows or columns separated by hairlines (border-t / border-l),
  with generous padding, NOT separate boxes.
- Radius is allowed ONLY on media (images: `r-14`, overflow-hidden) and controls
  (buttons via `btn.*`, inputs `r-14`, tag pills `r-20`, small icon chips `r-12`).
- Left-aligned by default: `<SectionHeader chip title intro action />` puts the eyebrow and
  heading on the left and intro/action on the right. Use `center` only for a short symmetric band.
- Headings: `font-display font-medium`, tight tracking; one phrase in `<Hi>` (use `<Hi dark>` on dark bands).
- Body text: `<Body>` (text-foreground/65) or `<Body dark>`.
- Tag pills: `r-20 border border-foreground/15 px-2.5 py-1 text-[12.5px]` (on dark: `border-white/20`).
- Icon marks: bare icon in `text-kola`, or `r-12 h-11 w-11 bg-kola-soft text-kola` chip.
- Buttons: `btn.primary` (indigo), `btn.dark`, `btn.outline`, on dark bands `btn.light` / `btn.ghostDark`; `<Arrow />`; `<TextLink>` for quiet links.
- Hover states on rows: subtle (title shifts 4px, arrow moves, hairline darkens). No lifting cards.
- Motion: `<Reveal>` fade-up only. Keep it light.
- Every page: fully responsive from 375px, no horizontal overflow, one h1, semantic lists/headings.
- No em dashes in copy. Do not invent facts, stats, clients, prices or testimonials.

## Building blocks (src/components/home/ui.tsx: read it first)
Container, Section (tone, bleed), line, lineDark, Chip (plain eyebrow), H2, Hi, Body,
SectionHeader, PageHero (inside-page hero, clears the fixed navbar), CtaPanel (full-width dark
closing band), Reveal, btn, Arrow, TextLink, ScrollText, CountUp.
`Tray` and `Card` still export but render nothing visual: remove their usages.

## Good patterns
- Stats: a row of big numbers separated by vertical hairlines, labels beneath.
- Feature list: numbered rows (01, 02 ...) with title left, description right, hairline between.
- Media grid (projects, articles): image (r-14, fixed aspect) with title and meta directly
  beneath on the band, no surrounding card; consistent gaps (gap-x-8 gap-y-14).
- Split: sticky heading column on the left, long content on the right.
- Dark band for emphasis (process, stats, closing CTA), full width.
