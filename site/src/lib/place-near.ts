/** Closest a floating element may get to the edge of the window. */
const MARGIN = 12

/**
 * Puts a fixed element (anchored at the top left) beside a point, such as the
 * mouse pointer, flipping to the other side to stay on screen.
 */
export function placeNear(element: HTMLElement, x: number, y: number, offset: number) {
  const { offsetWidth: width, offsetHeight: height } = element
  const viewWidth = document.documentElement.clientWidth
  let left = x + offset
  if (left + width > viewWidth - MARGIN) left = x - offset - width
  let top = y + offset
  if (top + height > window.innerHeight - MARGIN) top = y - offset - height
  left = Math.max(MARGIN, Math.min(left, viewWidth - width - MARGIN))
  top = Math.max(MARGIN, top)
  element.style.translate = `${Math.round(left)}px ${Math.round(top)}px`
}
