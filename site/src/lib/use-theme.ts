import { useEffect, useState } from "react"

export type Theme = "light" | "dark" | "system"

/** The chosen theme, applied to the page. Call once and share the result. */
export function useTheme() {
  // Every visit starts on the device setting (index.html applies it first).
  const [theme, setTheme] = useState<Theme>("system")

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const dark = theme === "system" ? prefersDark.matches : theme === "dark"
      document.documentElement.classList.toggle("dark", dark)
    }
    apply()
    if (theme !== "system") return
    // Follow the device if its setting changes while the page is open.
    prefersDark.addEventListener("change", apply)
    return () => prefersDark.removeEventListener("change", apply)
  }, [theme])

  return [theme, setTheme] as const
}
