# AGENTS.md — Optimum Auto Service Demo (`optimum-auto-demo`)

- Stack: React 18 + Vite 5 + TypeScript + Tailwind CSS + `@fontsource-variable/*` fonts.
- Documentation rule: always read `SITE_BLUEPRINT.md` alongside this file before modifying or promoting to production.
- Quality check:
  - `npm run typecheck && npm run build`
  - `impeccable detect --json src/` must output `[]`.
- Deployment:
  - GitHub Pages: `Burli9893/optimum-auto-demo` (`gh-pages` branch)
  - Oracle Nginx static folder: `/var/www/demo/optimum-auto/`
