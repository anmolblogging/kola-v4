import { Container } from "@/components/home/ui";

/* Loading skeleton for a single project page: mirrors the centred hero,
   the 3:2 featured image card and the reading column. */

const Bar = ({ className = "" }: { className?: string }) => (
  <div className={`r-12 bg-black/[0.06] ${className}`} />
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
      <section className="pt-36 md:pt-44 pb-10 md:pb-14">
        <Container>
          <div className="mx-auto flex max-w-[860px] flex-col items-center">
            <div className="r-20 h-7 w-28 bg-white" />
            <Bar className="mt-6 h-10 w-[80%] md:h-16" />
            <Bar className="mt-3 h-10 w-[55%] md:h-16" />
            <div className="mt-7 flex gap-2">
              {["w-24", "w-32", "w-20"].map((w) => (
                <div key={w} className={`r-20 h-8 bg-white ${w}`} />
              ))}
            </div>
          </div>

          {/* Featured image, 3:2 */}
          <div className="r-28 mx-auto mt-10 max-w-[1040px] bg-white p-2 md:mt-14 md:p-2.5">
            <div className="r-20 aspect-[3/2] bg-black/[0.05]" />
          </div>
        </Container>
      </section>

      {/* Reading column */}
      <section className="pb-20 md:pb-28">
        <Container>
          <div className="mx-auto max-w-[760px] space-y-12">
            <TextBlock />
            <TextBlock />
            <div className="space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="r-20 flex items-center justify-between gap-5 bg-white px-5 py-4 md:px-6">
                  <Bar className="h-4 w-2/3" />
                  <div className="keep-round h-8 w-8 shrink-0 bg-black/[0.05]" />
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
