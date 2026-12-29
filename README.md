<div align="center">

<h1>Satrio UI Lab</h1>

<p><strong>A practical design system for building consistent React interfaces.</strong></p>

<p>Explore design tokens, compare interaction states, and inspect implementation<br>examples in a searchable, responsive component catalog.</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5.9">
  <img src="https://img.shields.io/badge/components-15-93C5FD?style=flat-square" alt="15 React components">
  <img src="https://img.shields.io/badge/color_tokens-88-A7F3D0?style=flat-square" alt="88 primitive colors">
</p>

<p>
  <a href="https://satheoooo.github.io/satrio-ui-lab/"><strong>Open the lab ↗</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#gallery">Gallery</a> ·
  <a href="#component-catalog">Components</a> ·
  <a href="#technology">Technology</a>
</p>

<img src="docs/ui-lab-light.jpg" width="960" alt="Light theme showing primary, secondary and tertiary color scales">

</div>

## Overview

Satrio UI Lab connects the foundations of a design system with reusable frontend implementation. It separates primitive and semantic tokens, demonstrates interactive states through live previews, and provides copyable React/TypeScript usage examples.

It is a browser-based reference catalog with 15 reusable React exports across 13 component pages, not a published npm package. The demo uses local state, without a backend or user account.

## Features

| Area | Capability |
| --- | --- |
| **Foundations** | Color primitives and semantic theme roles, typography, spacing, radius, elevation and motion |
| **Token handoff** | 88 primitive colors in eight families; CSS variable and DTCG-compatible sRGB JSON downloads |
| **Component catalog** | Searchable sidebar, interactive previews, notes and copyable TypeScript snippets |
| **Theming** | Light/dark switching with the preference persisted in local browser storage |
| **Interaction design** | Native input semantics, keyboard-friendly tabs, dialogs, accordions and status messages |
| **Documentation** | Usage contracts, theme mappings and guidance for adapting component styles |

## Gallery

| Light theme | Dark theme |
| :---: | :---: |
| <img src="docs/ui-lab-light.jpg" width="460" alt="Color catalog with light theme"> | <img src="docs/ui-lab-dark.jpg" width="460" alt="Color catalog with dark theme"> |

Screenshots show the existing design system catalog.

## Component catalog

| Category | React exports |
| --- | --- |
| Actions and inputs | `Button`, `Label`, `TextField`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch` |
| Feedback | `Badge`, `Alert`, `Toast` |
| Navigation and overlays | `Tabs`, `Accordion`, `Modal` |
| Data display | `DataTable` |

Explore [the component API](docs/components.md) for prop contracts, variants and keyboard behavior, and [the foundations](docs/foundations.md) for the design token reference.

## Technology

| Layer | Tools |
| --- | --- |
| UI | React 19 and TypeScript |
| Styling | CSS variables, plain component CSS, Tailwind CSS 4 |
| Build | Vite 7 and npm |
| Test | Native Node.js test runner |
| Hosting | GitHub Pages, with a GitHub Actions build and deployment workflow |

---

<div align="center">

<strong>Satrio UI Lab</strong><br>
<a href="https://satheoooo.github.io/satrio-ui-lab/">Live catalog</a> · <a href="docs/foundations.md">Foundations</a> · <a href="docs/components.md">Component API</a> · <a href="https://github.com/satheoooo">GitHub</a>

</div>
