import { DaysCounter } from "@/components/days-counter"
import { LastUpdated } from "@/components/last-updated"
import { LinkPreview } from "@/components/link-preview"
import { NoiseBackground } from "@/components/noise-background"
import { SiteHeader } from "@/components/site-header"

const PREVIOUSLY = [
  {
    name: "Valeyo",
    href: "https://covaleyo.com/",
    image: "/assets/valeyo-preview.jpg",
    caption: "covaleyo.com",
  },
  {
    name: "Questrade",
    href: "http://questrade.com/",
    image: "/assets/questrade-preview.jpg",
    caption: "questrade.com",
  },
]

export default function App() {
  return (
    // Equal top and bottom rows keep the title in the vertical middle.
    <div className="relative grid min-h-svh grid-rows-[1fr_auto_1fr] gap-6 p-[12px] max-[359px]:gap-4 short:gap-2">
      <NoiseBackground />

      <SiteHeader />

      <main className="px-1 sm:px-5">
        <h1 className="max-w-[22ch] text-[clamp(min(2.25rem,10vw,10vh),min(6vw,11vh),5.5rem)] portrait:text-[clamp(min(2.25rem,10vw),7.4vw,5.5rem)] leading-[1.04] font-normal tracking-[-0.045em] text-balance">
          A Product Designer at{" "}
          {/* Keeps the comma on the same line as the pill. */}
          <span className="whitespace-nowrap">
            <LinkPreview
              href="https://gflenv.com/"
              image="/assets/gfl-preview.jpg"
              caption="gflenv.com"
              className="-mr-[0.08em] -ml-[0.14em] inline-block rounded-full px-[0.14em] leading-[0.96] text-gfl transition-colors duration-200 outline-none hover:bg-gfl/15 focus-visible:bg-gfl/15 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              GFL
            </LinkPreview>
            ,
          </span>{" "}
          making garbage pickup a little less messy.
        </h1>
        {/* The counter drops to its own line when the two don't fit. */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground min-[360px]:text-base sm:mt-6 sm:text-lg short:mt-2 short:text-sm">
          <p className="flex items-center gap-2.5">
            <span aria-hidden className="loading-circle" />
            New portfolio under construction
          </p>
          {/* Indented to line up with the text above when wrapped. */}
          <DaysCounter className="pl-5.5 sm:border-l sm:pl-4" />
        </div>

        {/* On the right edge of wide screens; under the title when there's no room. */}
        <aside
          aria-labelledby="previously"
          className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm min-[360px]:text-base max-[359px]:mt-3 short:mt-1 short:text-sm wide:absolute wide:top-1/2 wide:right-[12px] wide:mt-0 wide:-translate-y-1/2 wide:flex-col wide:items-end wide:gap-y-2"
        >
          <h2 id="previously" className="text-muted-foreground wide:text-sm">
            Previously at
          </h2>
          <ul className="flex gap-x-5 gap-y-1 wide:flex-col wide:items-end wide:text-lg">
            {PREVIOUSLY.map(({ name, ...preview }) => (
              <li key={name}>
                <LinkPreview
                  {...preview}
                  className="-mx-2 inline-block rounded-full px-2 py-0.5 transition-colors duration-200 outline-none hover:bg-foreground/10 focus-visible:bg-foreground/10 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  {name}
                </LinkPreview>
              </li>
            ))}
          </ul>
        </aside>
      </main>

      <footer className="flex items-baseline-last justify-between gap-3 self-end text-[0.6875rem] leading-none text-muted-foreground max-[359px]:flex-col-reverse max-[359px]:items-stretch sm:text-xs">
        {/* Stacked on narrow screens to leave room for the sentence. */}
        <div className="flex flex-col gap-1.5 whitespace-nowrap sm:flex-row sm:gap-3">
          <p>© {new Date().getFullYear()} Kevin Keen</p>
          <LastUpdated className="sm:border-l sm:pl-3" />
        </div>
        <p className="max-w-[44ch] text-right leading-normal text-balance">
          Lately I’ve been learning American Sign Language, playing basketball, reading Substack
          articles and getting fascinated by macroeconomics.
        </p>
      </footer>
    </div>
  )
}
