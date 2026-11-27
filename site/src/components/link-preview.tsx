import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

import { placeNear } from "@/lib/place-near"
import { cn } from "@/lib/utils"

/** Gap between the pointer and the popup. */
const OFFSET = 18

type LinkPreviewProps = {
  href: string
  /** A 16:10 screenshot of the destination. */
  image: string
  caption: string
  className?: string
  children: React.ReactNode
}

/** A link that shows a picture of its destination, following the mouse. */
export function LinkPreview({ href, image, caption, className, children }: LinkPreviewProps) {
  const popupRef = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  const place = (x: number, y: number) => {
    if (popupRef.current) placeNear(popupRef.current, x, y, OFFSET)
  }

  const follow = (event: React.PointerEvent) => {
    // Touch screens have no hover: a tap just opens the link.
    if (event.pointerType === "touch") return
    place(event.clientX, event.clientY)
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close()
    window.addEventListener("keydown", onKey)
    window.addEventListener("scroll", close, { passive: true })
    window.addEventListener("blur", close)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("scroll", close)
      window.removeEventListener("blur", close)
    }
  }, [open])

  return (
    <>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className={className}
        onPointerEnter={follow}
        onPointerMove={follow}
        onPointerLeave={() => setOpen(false)}
        onClick={() => setOpen(false)}
        onFocus={(event) => {
          // Keyboard users get the preview anchored under the link.
          if (!event.currentTarget.matches(":focus-visible")) return
          const box = event.currentTarget.getBoundingClientRect()
          place(box.left - OFFSET, box.bottom - OFFSET / 2)
          setOpen(true)
        }}
        onBlur={() => setOpen(false)}
      >
        {children}
      </a>
      {createPortal(
        // Always mounted, so the picture is loaded before the first hover.
        <div
          ref={popupRef}
          aria-hidden
          data-open={open || undefined}
          className={cn(
            "pointer-events-none invisible fixed top-0 left-0 z-50 w-80 max-w-[calc(100vw-1.5rem)] scale-95 rounded-xl border bg-popover p-1.5 text-popover-foreground opacity-0 shadow-xl",
            "motion-safe:transition-[opacity,scale,visibility] motion-safe:duration-150",
            "data-open:visible data-open:scale-100 data-open:opacity-100",
          )}
        >
          <img
            src={image}
            alt=""
            width={640}
            height={400}
            className="aspect-[16/10] w-full rounded-lg object-cover"
          />
          <p className="px-1 pt-1.5 pb-0.5 text-xs text-muted-foreground">{caption}</p>
        </div>,
        document.body,
      )}
    </>
  )
}
