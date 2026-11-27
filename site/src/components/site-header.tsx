import { useEffect, useRef, useState } from "react"

import { CopyButton } from "@/components/copy-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { useSwipeLeft } from "@/lib/use-swipe-left"
import { useTheme } from "@/lib/use-theme"
import { cn } from "@/lib/utils"

/** Narrower than this, the cards and theme toggle move into a menu. */
const WIDE_ENOUGH = "(min-width: 475px)"

const EMAIL = "kevin.keen99@gmail.com"

const LINKS = [
  { label: "Resume", href: "/assets/Kevin_Keen_Product_Resume.pdf" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kevin-keen-994b20144/" },
]

// Every card gets the same size from the grid; the label sits bottom-left.
const tile =
  "flex h-14.5 items-end rounded-md border bg-muted/40 px-2 pb-2 text-[0.6875rem] leading-tight uppercase transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-xs short:h-10 short:pb-1.5"
const linkTile = `${tile} text-muted-foreground hover:border-foreground/30 hover:text-foreground`

// Much bigger in the menu, where they are tapped with a thumb.
const menuTile = "h-full min-h-20 px-3 pb-3 text-sm short:h-full short:min-h-16 short:pb-2"

type ContactCardsProps = {
  className?: string
  /** Called when a link is followed. */
  onFollow?: () => void
}

function ContactCards({ className, onFollow }: ContactCardsProps) {
  const linkClass = cn(linkTile, className)
  return (
    <>
      <span className={cn(tile, "font-medium", className)}>Kevin Keen</span>
      {LINKS.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className={linkClass}
          onClick={onFollow}
        >
          {link.label}
        </a>
      ))}
      <CopyButton value={EMAIL} className={linkClass}>
        Email
      </CopyButton>
    </>
  )
}

/** Three lines, each shorter than the one above: an upside-down staircase. */
function MenuIcon() {
  return (
    <span aria-hidden className="flex w-5 flex-col items-end gap-1">
      <span className="h-0.5 w-5 rounded-full bg-foreground" />
      <span className="h-0.5 w-3.5 rounded-full bg-foreground" />
      <span className="h-0.5 w-2 rounded-full bg-foreground" />
    </span>
  )
}

export function SiteHeader() {
  // Held here so the choice survives the menu closing.
  const [theme, setTheme] = useTheme()
  const [open, setOpen] = useState(false)
  const swiped = useRef(false)

  // On small screens, dragging in from the right side opens the menu too.
  useSwipeLeft(() => {
    if (window.matchMedia(WIDE_ENOUGH).matches) return
    swiped.current = true
    setOpen(true)
  })

  // Don't leave the menu open if the window grows past it.
  useEffect(() => {
    const wide = window.matchMedia(WIDE_ENOUGH)
    const close = () => wide.matches && setOpen(false)
    wide.addEventListener("change", close)
    return () => wide.removeEventListener("change", close)
  }, [])

  return (
    <header className="self-start">
      <div className="flex items-start justify-between gap-2 max-[475px]:hidden">
        <nav aria-label="Contact" className="grid max-w-126 flex-1 grid-cols-4 gap-0.5">
          <ContactCards />
        </nav>
        <ThemeToggle
          theme={theme}
          onChange={setTheme}
          itemClassName="w-9 pointer-coarse:h-10 pointer-coarse:w-10"
        />
      </div>

      <div className="flex justify-end min-[475px]:hidden">
        <Popover
          open={open}
          onOpenChange={(next) => {
            swiped.current = false
            setOpen(next)
          }}
        >
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              aria-label={open ? "Close menu" : "Open menu"}
              className="size-11 bg-card/70"
            >
              <MenuIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            sideOffset={8}
            aria-label="Menu"
            // The screen's width less the page's 12px margin, and tall, but always
            // leaving room underneath to tap outside and close it.
            className="h-[calc(100svh-64px-max(8rem,22svh))] max-h-(--radix-popover-content-available-height) min-h-[17rem] w-[calc(100vw-24px)] gap-2 overflow-y-auto p-2"
            collisionPadding={12}
            // Start on the first link (by default links are skipped).
            onOpenAutoFocus={(event) => {
              event.preventDefault()
              const menu = event.currentTarget as HTMLElement
              // After a swipe, a focus ring on a card would look like a selection.
              const target = swiped.current ? menu : menu.querySelector("a")
              target?.focus({ preventScroll: true })
            }}
          >
            <nav aria-label="Contact" className="grid flex-1 grid-cols-2 grid-rows-2 gap-0.5">
              <ContactCards className={menuTile} onFollow={() => setOpen(false)} />
            </nav>
            <ThemeToggle
              theme={theme}
              onChange={setTheme}
              className="w-full shrink-0"
              itemClassName="h-14 flex-1 [&_svg:not([class*='size-'])]:size-5 short:h-11"
            />
          </PopoverContent>
        </Popover>
      </div>
    </header>
  )
}
