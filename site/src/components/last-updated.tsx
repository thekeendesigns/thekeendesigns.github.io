// The newest commit's date (YYYY-MM-DD), set at build time by vite.config.ts.
declare const __LAST_UPDATED__: string | null

export function LastUpdated({ className }: { className?: string }) {
  if (!__LAST_UPDATED__) return null

  // Read and format as UTC, so every visitor sees the same month.
  const label = new Date(__LAST_UPDATED__).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })

  return (
    <p className={className}>
      Last Updated: <time dateTime={__LAST_UPDATED__}>{label}</time>
    </p>
  )
}
