import { Container, line } from "@/components/home/ui";

/* Loading skeleton for a single project page: mirrors the left-aligned hero,
   the wide 3:2 featured image, the facts row and the reading column. No boxes. */

const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`r-12 bg-foreground/[0.07] ${className}`} />
);

const TextBlock = () => (
  <div className="space-y-3">
    <Bar className="h-6 w-40" />
    <Bar className="h-4 w-full" />
    <Bar className="h-4 w-[94%]" />
    <Bar className="h-4 w-[88%]" />
    <Bar className="h-4 w-[62%]" />
  </div>
);

const ProjectPageLoader = () => (
  <div className="min-h-screen bg-background" role="status" aria-label="Loading project">
    <div className="animate-pulse" aria-hidden="true">
      {/* Hero */}
      <section className="pt-36 md:pt-48 pb-16 md:pb-[104px]">
        <Container>
          <Bar className="h-4 w-24" />
          <div className="mt-8 flex gap-2">
            {["w-24", "w-32", "w-20"].map((w) => (
              <div key={w} className={`r-20 h-7 bg-foreground/[0.06] ${w}`} />
            ))}
          </div>
          <Bar className="mt-6 h-12 w-[82%] max-w-[760px] md:h-20" />
          <Bar className="mt-3 h-12 w-[56%] max-w-[520px] md:h-20" />
          <div className={`mt-10 border-t ${line} pt-8 md:mt-14`}>
            <Bar className="h-4 w-[70%] max-w-[560px]" />
            <Bar className="mt-3 h-4 w-[52%] max-w-[420px]" />
          </div>

          {/* Featured image, 3:2 */}
          <div className="r-14 mt-12 aspect-[3/2] bg-foreground/[0.06] md:mt-16" />

          {/* Facts row */}
          <div className={`mt-12 grid grid-cols-2 gap-x-6 border-t ${line} md:mt-16 lg:grid-cols-4 lg:gap-x-0 lg:border-b`}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className={`border-b ${line} py-6 lg:border-b-0 lg:border-l lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0`}>
                <Bar className="h-3 w-16" />
                <Bar className="mt-3 h-5 w-28" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Reading column */}
      <section className="bg-white py-16 md:py-[104px]">
        <Container>
          <div className="max-w-[760px] space-y-12">
            <TextBlock />
            <TextBlock />
            <div className={`border-t ${line}`}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={`flex items-center justify-between gap-6 border-b ${line} py-6`}>
                  <Bar className="h-4 w-2/3" />
                  <Bar className="h-5 w-5 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  </div>
);

export default ProjectPageLoader;
