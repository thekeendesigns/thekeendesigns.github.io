import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

/**
 * Build the new portfolio here. It is only reachable on the dev server
 * (/portfolio.html) and is left out of `npm run build`.
 */
export default function Portfolio() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl items-center p-4">
      <Card className="w-full">
        <CardHeader>
          <CardTitle>New portfolio (draft)</CardTitle>
          <CardDescription>
            Edit src/portfolio/Portfolio.tsx to start building. This page is not published.
          </CardDescription>
        </CardHeader>
      </Card>
    </main>
  )
}
