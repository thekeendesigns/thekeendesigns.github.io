import { useEffect, useState } from "react"
import { Monitor, Moon, Sun } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const OPTIONS = [
  { value: "light", label: "Light mode", icon: Sun },
  { value: "dark", label: "Dark mode", icon: Moon },
  { value: "system", label: "Use system setting", icon: Monitor },
] as const

type Theme = (typeof OPTIONS)[number]["value"]

// Bigger targets for fingers, slightly narrower on phones so the cards still fit.
const item = "w-9 pointer-coarse:h-10 pointer-coarse:w-10 pointer-coarse:max-[479px]:w-8"

export function ThemeToggle() {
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

  return (
    <ToggleGroup
      type="single"
      size="sm"
      variant="outline"
      spacing={0}
      value={theme}
      aria-label="Color theme"
      onValueChange={(value) => value && setTheme(value as Theme)}
      className="shrink-0 bg-card"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          title={label}
          className={item}
        >
          <Icon aria-hidden />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
