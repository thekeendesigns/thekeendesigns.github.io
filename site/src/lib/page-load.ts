declare global {
  interface Window {
    /** Defined by the inline script in index.html. */
    pageLoader?: {
      progress(percent: number): void
      finish(): void
    }
  }
}

/** Longest to wait for the font before showing the page with a fallback. */
const FONT_TIMEOUT = 5000

/** Resolves once the app's stylesheets have arrived (see vite.config.ts). */
export function stylesLoaded() {
  const links = Array.from(document.querySelectorAll<HTMLLinkElement>("link[data-app-style]"))
  return Promise.all(
    links.map((link) =>
      link.media !== "print"
        ? Promise.resolve()
        : new Promise((resolve) => {
            link.addEventListener("load", resolve, { once: true })
            link.addEventListener("error", resolve, { once: true })
          }),
    ),
  )
}

/** Waits for the font, then swaps the loader for the page. */
export async function revealPage() {
  window.pageLoader?.progress(90)
  await Promise.race([
    document.fonts.load('400 1em "Geist Variable"').catch(() => {}),
    new Promise((resolve) => setTimeout(resolve, FONT_TIMEOUT)),
  ])
  window.pageLoader?.finish()
}
