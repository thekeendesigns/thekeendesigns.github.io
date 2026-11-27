import { useEffect, useRef } from "react"

/**
 * A swipe may start anywhere in this share of the screen, measured from the right.
 * Wider than the very edge, which phones often reserve for back and forward.
 */
const START_ZONE = 0.4
/** How far the finger must travel left, in pixels. */
const DISTANCE = 60
/** Longest a swipe may take, in ms. Slower drags are ignored. */
const TIME_LIMIT = 1000

/** Calls back when a finger drags leftward from the right side of the screen. */
export function useSwipeLeft(onSwipe: () => void) {
  const callback = useRef(onSwipe)
  useEffect(() => {
    callback.current = onSwipe
  })

  useEffect(() => {
    let start: { x: number; y: number; time: number } | null = null

    const onStart = (event: TouchEvent) => {
      const touch = event.touches[0]
      const zoomed = (window.visualViewport?.scale ?? 1) > 1.01
      const eligible =
        event.touches.length === 1 &&
        !zoomed && // dragging is how a zoomed page is moved around
        touch.clientX >= window.innerWidth * (1 - START_ZONE)
      start = eligible ? { x: touch.clientX, y: touch.clientY, time: event.timeStamp } : null
    }

    const onMove = (event: TouchEvent) => {
      if (!start) return
      const touch = event.touches[0]
      const left = start.x - touch.clientX
      const vertical = Math.abs(touch.clientY - start.y)
      const tooSlow = event.timeStamp - start.time > TIME_LIMIT
      const scrolling = vertical > 30 && vertical > left
      if (event.touches.length !== 1 || tooSlow || scrolling) {
        start = null
      } else if (left >= DISTANCE && left > vertical * 1.5) {
        start = null
        callback.current()
      }
    }

    const cancel = () => {
      start = null
    }

    window.addEventListener("touchstart", onStart, { passive: true })
    window.addEventListener("touchmove", onMove, { passive: true })
    window.addEventListener("touchend", cancel)
    window.addEventListener("touchcancel", cancel)
    return () => {
      window.removeEventListener("touchstart", onStart)
      window.removeEventListener("touchmove", onMove)
      window.removeEventListener("touchend", cancel)
      window.removeEventListener("touchcancel", cancel)
    }
  }, [])
}
