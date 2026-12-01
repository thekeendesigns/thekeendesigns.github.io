import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'

// Lets the loader in index.html paint before the stylesheet has downloaded.
// src/lib/page-load.ts waits for it before showing the page.
const nonBlockingCss: Plugin = {
  name: 'non-blocking-css',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(
        /<link rel="stylesheet"([^>]*)>/g,
        `<link rel="stylesheet"$1 media="print" onload="this.media='all'" data-app-style>`,
      ),
  },
}

function git(...args: string[]) {
  return execFileSync('git', args, {
    cwd: fileURLToPath(new URL('.', import.meta.url)),
    encoding: 'utf8',
  }).trim()
}

// Start of the "Days since" count: the date of the commit that
// first added this folder's index.html, so later deploys don't reset it. Set the
// LAUNCH_DATE environment variable (YYYY-MM-DD) to choose a different day.
function launchDate() {
  if (process.env.LAUNCH_DATE) return process.env.LAUNCH_DATE
  try {
    // A shallow clone makes the newest commit look like the first one.
    if (git('rev-parse', '--is-shallow-repository') === 'true') {
      throw new Error('the git history is incomplete (use fetch-depth: 0)')
    }
    const added = git('log', '--diff-filter=A', '--format=%cI', '--', 'index.html')
    // Newest first, so the last line is the original. Empty until committed.
    return added.split('\n').pop() || null
  } catch (error) {
    // Failing the deploy is better than publishing a counter that is wrong.
    if (process.env.CI) throw error
    return null
  }
}

// "Last Updated": the date (YYYY-MM-DD) of the newest commit being built. Every
// push to master rebuilds the site, so it follows what has been pushed.
function lastUpdated() {
  try {
    return git('log', '-1', '--format=%cs') || null
  } catch (error) {
    if (process.env.CI) throw error
    return null
  }
}

// Only index.html (the landing page) is a build input, so portfolio.html is
// available on the dev server but is never part of the published site.
export default defineConfig({
  plugins: [react(), tailwindcss(), nonBlockingCss],
  define: {
    __LAUNCH_DATE__: JSON.stringify(launchDate()),
    __LAST_UPDATED__: JSON.stringify(lastUpdated()),
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
