import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { Check } from "lucide-react"

import { placeNear } from "@/lib/place-near"
import { cn } from "@/lib/utils"

/** Gap between the pointer and the tooltip. */
const OFFSET = 14
/** How long the tooltip stays up, in ms. */
const DURATION = 3000

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers, and pages not served over HTTPS.
    const field = document.createElement("textarea")
    field.value = text
    field.style.position = "fixed"
    field.style.opacity = "0"
    const focused = document.activeElement as HTMLElement | null
    // Beside the button, so copying from inside the menu doesn't close it.
    ;(focused?.parentElement ?? document.body).append(field)
    field.select()
    const copied = document.execCommand("copy")
    field.remove()
    focused?.focus({ preventScroll: true })
    return copied
  }
}

type CopyButtonProps = {
  /** The text put on the clipboard. */
  value: string
  className?: string
  children: React.ReactNode
}

/** Copies a value and confirms it with a tooltip that follows the mouse. */
export function CopyButton({ value, className, children }: CopyButtonProps) {
  const tooltipRef = useRef<HTMLDivElement>(null)
  const point = useRef({ x: 0, y: 0 })
  const timer = useRef(0)
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(true)
  /** Goes up on every click, to replay the animation. */
  const [clicks, setClicks] = useState(0)

  // If copying is blocked, show the address so it can still be typed out.
  const message = copied ? "Copied" : value

  const onClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    if (event.detail === 0) {
      // Keyboard: there is no pointer, so sit under the button.
      const box = event.currentTarget.getBoundingClientRect()
      point.current = { x: box.left - OFFSET, y: box.bottom - OFFSET / 2 }
    } else {
      point.current = { x: event.clientX, y: event.clientY }
    }
    setCopied(await copyText(value))
    setClicks((n) => n + 1)
    setOpen(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), DURATION)
  }

  // Track the pointer all the time, so the tooltip never lags behind it.
  useEffect(() => {
    const follow = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      point.current = { x: event.clientX, y: event.clientY }
      if (tooltipRef.current) placeNear(tooltipRef.current, event.clientX, event.clientY, OFFSET)
    }
    window.addEventListener("pointermove", follow, { passive: true })
    return () => {
      window.removeEventListener("pointermove", follow)
      window.clearTimeout(timer.current)
    }
  }, [])

  // Position it once the new message has set its width.
  useEffect(() => {
    if (tooltipRef.current) {
      placeNear(tooltipRef.current, point.current.x, point.current.y, OFFSET)
    }
  }, [clicks])

  return (
    <>
      <button type="button" className={cn("cursor-pointer text-left", className)} onClick={onClick}>
        {children}
      </button>
      {createPortal(
        <>
          <span role="status" className="sr-only">
            {open && (copied ? `Copied ${value}` : `Could not copy. The address is ${value}`)}
          </span>
          <div ref={tooltipRef} aria-hidden className="pointer-events-none fixed top-0 left-0 z-60">
            <div
              // A new key restarts the entrance on repeat clicks.
              key={clicks}
              data-copy-tooltip={open ? "open" : "closed"}
              className={cn(
                "flex items-center gap-1.5 rounded-md bg-foreground px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-background shadow-lg",
                open
                  ? "motion-safe:animate-in motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:slide-in-from-bottom-2"
                  : "invisible translate-y-1 scale-95 opacity-0 motion-safe:transition-[opacity,translate,scale,visibility] motion-safe:duration-200",
              )}
            >
              {copied && (
                <Check className="size-3.5 motion-safe:animate-in motion-safe:duration-500 motion-safe:zoom-in-0 motion-safe:spin-in-90" />
              )}
              {message}
            </div>
          </div>
        </>,
        document.body,
      )}
    </>
  )
}
