# Designai Systems Studio

An interactive, beginner-to-pro learning environment for classic system design
and production AI architecture. Built as a static site so it can run from a
local folder or GitHub Pages without an API key or account.

## Preview locally

Build the TypeScript source, then open `site/index.html` in a browser, or serve
the `site/` folder:

```bash
npm ci
npm run build
python3 -m http.server 4173 --directory site
```

Then visit `http://localhost:4173`.

## Publish

The workflow in `.github/workflows/pages.yml` runs `npm ci` and compiles the
TypeScript source on pull requests and pushes to `main`. A successful push to
`main` also packages `site/` and deploys it to GitHub Pages. In repository
Settings → Pages, select **GitHub Actions** as the source.

## Included

- Guided path: foundations → distributed systems → AI architecture → production
- Interactive request trace and architecture variants (classic, RAG, agent)
- Traffic and failure-mode lab with illustrative estimates
- Searchable lesson catalogue, checkpoints, and browser-local progress
- Curated primary sources and selected talks
- Reduced-motion and keyboard-friendly interactions

The site has no runtime dependencies, analytics, or data-collection calls. The
only build dependency is TypeScript. Lesson progress stays in the learner's
browser.

