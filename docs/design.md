# Design: Designai Systems Studio

## Decision

Use a static site in `site/`, built with semantic HTML, CSS, inline SVG, and
TypeScript compiled to browser JavaScript. Keep the learning product independent
from vendor APIs so it can run on GitHub Pages and as a local ZIP.

## Learner journey

```mermaid
flowchart LR
    A[Choose a path] --> B[Understand a mental model]
    B --> C[Watch a request move]
    C --> D[Change a design decision]
    D --> E[Try a design brief]
    E --> F[Check the trade-off]
    F --> G[Continue to the next level]
```

The page has one clear entry point, the learning path; a request trace that
turns the architecture diagram into an explanation; a lab for exploring
traffic and failure; and a lesson catalogue grouped by level. Lesson completion
uses `localStorage` and is explicitly device-local.

## Architecture

```mermaid
flowchart TD
    Browser[Browser]
    HTML[index.html]
    CSS[styles.css]
    TS[app.ts: modules, trace, lab, progress]
    JS[app.js: browser output]
    LS[(localStorage)]
    Browser --> HTML
    HTML --> CSS
    HTML --> JS
    TS --> JS
    JS <--> LS
```

There is no application server. All learning content ships with the site.
Interactive diagrams use inline SVG and accessible text; no model calls or
analytics transmit learner data.

## Teaching model

Each lesson uses the same sequence: plain-language idea, diagram or example,
design choice, failure mode, and a short self-check. Difficulty increases from
foundations to building blocks to production-level design and governance.

## Quality and safety

- Label every simulator output as illustrative instead of implying benchmark
  accuracy.
- Prefer progressive disclosure over a dense glossary dump.
- Make diagram state readable through labels and a trace log, not color alone.
- Respect `prefers-reduced-motion` and use motion to explain data flow.
- Keep links to standards, research, and vendor documentation separate from
  tutorial claims so learners can check the source.

## Release

The `.github/workflows/pages.yml` workflow uploads the `site/` directory as a
Pages artifact and deploys it. The site-only repository can be public without
exposing the source repository or unrelated project files.

