# Yuhan Fu · Academic homepage

[mondederex.github.io](https://mondederex.github.io/) is a static site built with React and vinext.

- Edit the profile and paper records in `app/site-content.ts`. The `equal` list controls the contribution markers. The displayed venue can differ from the year of the arXiv citation.
- The layout and paper illustrations live in `app/page.tsx`. Styles are in `app/globals.css`.
- The social preview is `public/og.jpg` (1200 × 630). Update the image version in `app/layout.tsx` when replacing it.

## Development

Use Node.js 22.13+ and pnpm 11. Run `pnpm install --frozen-lockfile`, then `pnpm dev`.
Run `pnpm lint`, `pnpm exec tsc --noEmit --incremental false`, and `pnpm test` before publishing.

Pushes to `main` trigger the GitHub Pages workflow, which builds and deploys `dist/client`.
