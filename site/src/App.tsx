import { CopyButton } from "@/components/copy-button"
import { DaysCounter } from "@/components/days-counter"
import { LinkPreview } from "@/components/link-preview"
import { NoiseBackground } from "@/components/noise-background"
import { ThemeToggle } from "@/components/theme-toggle"

const EMAIL = "kevin.keen99@gmail.com"

const LINKS = [
  { label: "Resume", href: "/assets/Kevin_Keen_Product_Resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-keen-994b20144/" },
]

// Every card gets the same size from the grid; the label sits bottom-left.
const tile =
  "flex h-14.5 items-end rounded-md border bg-muted/40 px-2 pb-2 text-[0.6875rem] leading-tight uppercase transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-xs short:h-10 short:pb-1.5"

const ABOUT = [
  "Learning - American Sign Language",
  "Playing - Basketball",
  "Reading - Substack Articles",
  "Fascinating - Macroeconomics",
]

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

      <header className="flex items-start justify-between gap-2 self-start">
        <nav
          aria-label="Contact"
          // Two by two on the narrowest phones, otherwise one row.
          className="grid max-w-64 flex-1 grid-cols-2 gap-0.5 min-[440px]:max-w-126 min-[440px]:grid-cols-4"
        >
          <span className={`${tile} font-medium`}>Kevin Keen</span>
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`${tile} text-muted-foreground hover:border-foreground/30 hover:text-foreground`}
            >
              {link.label}
            </a>
          ))}
          <CopyButton
            value={EMAIL}
            className={`${tile} text-muted-foreground hover:border-foreground/30 hover:text-foreground`}
          >
            Email
          </CopyButton>
        </nav>
        <ThemeToggle />
      </header>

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
          making garbage pickup a little less messy and even fun?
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

      <footer className="flex items-end justify-between gap-3 self-end text-[0.6875rem] leading-none text-muted-foreground max-[339px]:flex-col-reverse max-[339px]:items-stretch sm:text-xs">
        <p className="whitespace-nowrap">© {new Date().getFullYear()} Kevin Keen</p>
        <ul aria-label="About me" className="flex flex-col items-end gap-1.5 short:gap-1">
          {ABOUT.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </footer>
    </div>
  )
}
