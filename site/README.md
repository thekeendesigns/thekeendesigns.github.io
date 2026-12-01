# Portfolio site

Vite, React, Tailwind CSS and [shadcn/ui](https://ui.shadcn.com/).

```sh
npm install
npm run dev      # landing page:    http://localhost:5173/
                 # portfolio draft: http://localhost:5173/portfolio.html
npm run build    # outputs the landing page only, to dist/
npm run preview  # serves the built site
```

| Path | What it is |
| --- | --- |
| `src/App.tsx` | Landing page layout and copy |
| `src/components/noise-background.tsx` | The pointer trail and click wave |
| `src/components/link-preview.tsx` | The hover preview on the GFL link |
| `src/components/copy-button.tsx` | The Email card: copies the address and shows "Copied" |
| `src/components/days-counter.tsx` | The "Days since" counter |
| `src/components/last-updated.tsx` | The "Last Updated" month and year |
| `src/components/site-header.tsx` | Contact cards, theme toggle and the small-screen menu |
| `src/lib/use-swipe-left.ts` | The swipe that opens that menu |
| `index.html`, `src/lib/page-load.ts` | The progress bar shown only on slow loads |
| `public/assets/*-preview.jpg` | Homepage screenshots shown when hovering the company links |
| `src/index.css` | Theme colors |
| `src/portfolio/` | The new portfolio (not published) |
| `public/` | Files copied to the site as-is, such as the resume |

## Publishing

`.github/workflows/deploy.yml` (in the repository root) builds this folder and deploys it to
GitHub Pages on every push to `master`. In the repository, set
**Settings → Pages → Build and deployment → Source** to **GitHub Actions** first.

## Last Updated

Shows the month and year of the newest commit in the build. Pushing to `master`
rebuilds the site, so there is nothing to edit by hand.

## Days since counter

The count starts on the date of the commit that first added `site/index.html`, so commit when
you are ready to publish. It reads 0 until then. To start from another day, add
`env: { LAUNCH_DATE: "YYYY-MM-DD" }` to the `npm run build` step in the deploy workflow.

## Launching the new portfolio

The draft is hidden because `vite build` only builds `index.html`. When it is ready, render
`Portfolio` from `src/main.tsx` instead of `App`, and delete `portfolio.html`.

"Hidden" means not published to the website. If the GitHub repository is public, anyone can
still read the draft's source code there.
