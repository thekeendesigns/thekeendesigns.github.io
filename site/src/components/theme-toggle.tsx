import { Monitor, Moon, Sun } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { Theme } from "@/lib/use-theme"
import { cn } from "@/lib/utils"

const OPTIONS = [
  { value: "light", label: "Light mode", icon: Sun },
  { value: "dark", label: "Dark mode", icon: Moon },
  { value: "system", label: "Use system setting", icon: Monitor },
] as const

type ThemeToggleProps = {
  theme: Theme
  onChange: (theme: Theme) => void
  className?: string
  itemClassName?: string
}

export function ThemeToggle({ theme, onChange, className, itemClassName }: ThemeToggleProps) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      variant="outline"
      spacing={0}
      value={theme}
      aria-label="Color theme"
      onValueChange={(value) => value && onChange(value as Theme)}
      className={cn("shrink-0 bg-card", className)}
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => (
        <ToggleGroupItem
          key={value}
          value={value}
          aria-label={label}
          title={label}
          className={itemClassName}
        >
          <Icon aria-hidden />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
