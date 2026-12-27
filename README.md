# Satrio UI Lab

**Design in detail. Build with intent.** An independent, recruiter-facing UI engineering prototype built with React, TypeScript, Tailwind CSS and Vite. Explore eight reusable components, inspect their usage and switch between light and dark themes.

**[Live playground](https://satheoooo.github.io/satrio-ui-lab/)** · [Portfolio](https://portofolio.satriolehandika.workers.dev/) · [Design foundations](docs/foundations.md)

## Live preview

![Dark theme homepage](docs/ui-lab-dark.jpg)

<details>
<summary>Light theme</summary>

![Light theme homepage](docs/ui-lab-light.jpg)

</details>

## What is inside?

| Component | Interactive behaviour |
| --- | --- |
| Button | Primary, secondary, ghost and danger variants; disabled and loading states |
| Text field | Label, helper text, email validation and error state |
| Select | Native single-value selection |
| Switch | Accessible checkbox-based toggle |
| Badge | Semantic status treatments |
| Dialog | Native modal, keyboard escape and form confirmation |
| Toast | Dismissible feedback with live-region announcement |
| Data table | Search, ascending/descending name sorting and empty state |

The gallery uses semantic CSS tokens, consistent spacing, keyboard focus indicators, browser-native controls, reduced-motion preferences and responsive layouts. Theme preferences are stored locally. All demo records are fictional; there is no backend, user account or collection of personal data.

## Run locally

Requires a supported Node.js version (Node 24 recommended).

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

## Structure

- `src/components.tsx` — typed reusable components.
- `src/main.tsx` — interactive gallery, examples, theme and feedback state.
- `src/styles.css` — semantic tokens, styles and responsive layouts.
- `docs/foundations.md` — design specification and Figma handoff mapping.
- `.github/workflows/deploy.yml` — build verification and GitHub Pages deployment.

## Design intent

A focused component lab rather than a production-ready package. Native semantics and explicit states take precedence over ornamental complexity. The examples show implementation patterns that can be tested and extended independently.

This prototype was developed with AI-assisted implementation. Review and testing are part of the development process; it does not claim full accessibility certification or production readiness.
