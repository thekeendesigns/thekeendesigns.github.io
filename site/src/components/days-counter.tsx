import { cn } from "@/lib/utils"

/** When the site first went out. Filled in at build time by vite.config.ts. */
declare const __LAUNCH_DATE__: string | null

const DAY = 24 * 60 * 60 * 1000

/** Whole calendar days from the launch date to today, on the visitor's clock. */
function daysSince(date: string | null) {
  if (!date) return 0
  // A bare YYYY-MM-DD would otherwise be read as midnight UTC.
  const start = new Date(date.length === 10 ? `${date}T00:00` : date)
  if (Number.isNaN(start.getTime())) return 0
  // Compare dates in UTC so daylight saving changes can't shift the count.
  const midnight = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
  return Math.max(0, Math.round((midnight(new Date()) - midnight(start)) / DAY))
}

export function DaysCounter({ className }: { className?: string }) {
  return (
    <p className={cn("whitespace-nowrap", className)}>
      Days since:{" "}
      <span className="text-foreground tabular-nums">{daysSince(__LAUNCH_DATE__)}</span>
    </p>
  )
}
