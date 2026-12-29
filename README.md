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
  <a href="#getting-started">Getting started</a> ·
  <a href="#testing">Testing</a> ·
  <a href="#reuse-in-another-project">Reuse</a> ·
  <a href="docs/components.md">Component API</a>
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

## Getting started

### Requirements

Use [Git](https://git-scm.com/downloads), [Node.js 24](https://nodejs.org/) and npm, plus a modern web browser. Node.js 24 matches the GitHub Actions configuration and supports the TypeScript test files directly.

| OS | Development shell |
| --- | --- |
| Linux | Terminal (Bash or compatible shell) |
| Windows | PowerShell, Command Prompt or Git Bash |
| macOS | Terminal (zsh or Bash) |

The commands below are intended for all three systems; the deployment workflow builds on Ubuntu. This is not a completed operating-system test matrix.

### Linux

Install Git and Node.js from the official links or your distribution's package manager, then run:

```bash
git --version
node --version
npm --version
git clone https://github.com/satheoooo/satrio-ui-lab.git
cd satrio-ui-lab
npm ci
npm run dev
```

### Windows

Install Git and Node.js from the official links. Reopen PowerShell after installation.

```powershell
git --version
node --version
npm --version
git clone https://github.com/satheoooo/satrio-ui-lab.git
cd satrio-ui-lab
npm ci
npm run dev
```

If PowerShell blocks npm's script wrapper, use Command Prompt or Git Bash rather than changing global execution policies.

### macOS

Install Git and Node.js using the links above, then open Terminal. If you are prompted to install developer tools for Git, follow the macOS prompt.

```bash
git --version
node --version
npm --version
git clone https://github.com/satheoooo/satrio-ui-lab.git
cd satrio-ui-lab
npm ci
npm run dev
```

On each system, open the localhost URL that Vite prints (normally `http://localhost:5173`). Keep the terminal running while using the lab. Press **Ctrl+C** to stop the server. No environment variables, API keys or database setup are required.

## Testing

### Automated checks

With Node.js 24, use the same commands on Linux, Windows and macOS from the project directory:

```bash
npm test
npm run build
npm run preview
```

| Check | What it verifies |
| --- | --- |
| `npm test` | Eight color families with 11 ordered shades, readable swatches, CSS/JSON export consistency, selected light/dark contrast pairs and control boundaries |
| `npm run build` | TypeScript checks and static production output in `dist/` |
| `npm run preview` | A local server to inspect the production bundle; use the URL it prints (normally `http://localhost:4173`) |

The contrast checks cover selected token combinations, not full accessibility certification. Test new combinations and actual browser behavior separately.

### Manual browser checklist

| Check | Expected result |
| --- | --- |
| Token browsing | Color scales and semantic roles load; sample swatches copy in HEX or CSS-variable format |
| Theme | Switch light/dark, reload, and verify the theme preference persists |
| Export tokens | Download CSS and JSON; confirm the CSS contains primitives and semantic roles and JSON contains 88 primitive colors |
| Search and navigation | Search for Button or Dialog, open a matching result, and reload its hash URL |
| Preview and Code | Try variants, form field states and disabled/busy controls; switch to Code and copy an example |
| Keyboard interaction | Try tab traversal, arrow keys in Tabs, Escape in Dialog, and focus restoration |
| Responsive catalog | Check 390px, 768px and 1440px widths, including the mobile sidebar |
| Production preview | Confirm the built app loads without missing assets or console exceptions |

A push to `main` triggers the [Pages workflow](.github/workflows/deploy.yml), which installs dependencies, builds and deploys. It does not run the token test script automatically; run it before submitting changes.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies |
| `npm run dev` | Start local development |
| `npm test` | Run token and contrast tests |
| `npm run build` | Type-check and bundle |
| `npm run preview` | Inspect the production build locally |

## Reuse in another project

1. Open [Colors](https://satheoooo.github.io/satrio-ui-lab/#/foundations/colors), choose **Export tokens**, then **Download CSS**. Save `satrio-tokens.css` in your app's `src/ui/` directory.
2. Copy [components.tsx](src/components.tsx) and [components.css](src/components.css) into the same directory. These files use React 19 and plain CSS. The lab uses Vite and Tailwind, but the copied controls work without the catalog styles.
3. Import both stylesheets once at the app entry. Use the following example in `src/App.tsx`.

```tsx
import "./ui/satrio-tokens.css";
import "./ui/components.css";
import { Button, TextField } from "./ui/components";

export default function App() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <TextField label="Email address" name="email" type="email" autoComplete="email" required />
      <Button type="reset" variant="secondary">Clear</Button>
    </form>
  );
}
```

The lab's **Code** snippets assume the example sits beside `components.tsx`. Adjust the relative import when placing a snippet elsewhere. Use `document.documentElement.dataset.theme = "dark"` to select dark mode and `"light"` to switch back. Set your page background and text to `var(--bg)` and `var(--text)`.

For colors alone, select **Copy as → HEX** or **CSS variable** and choose a swatch. CSS variables require the CSS export. **Download JSON** provides the 88 primitive colors as DTCG sRGB values for compatible tools.

## Project structure

```text
src/
  main.tsx            Catalog, navigation, theme and downloads
  foundations.tsx     Foundation pages
  tokens.ts           Primitive palettes and token exporters
  theme.css           Semantic light/dark roles
  components.tsx      React component implementations
  components.css      Reusable component styles
  examples.tsx        Interactive catalog demos
  snippets.ts         Copyable TypeScript examples
  index.ts            Public exports
  styles.css          Catalog styling
docs/                 Foundation and component documentation
tests/                Token and contrast checks
.github/workflows/    Pages deployment workflow
```

## Maintain the library

| Change | Files |
| --- | --- |
| Edit a shade or family | [tokens.ts](src/tokens.ts) is the source for swatches, CSS primitives, and JSON. Keep the values in shade order. |
| Change a theme pairing | Update [theme.css](src/theme.css), [the reference](docs/foundations.md), and the relevant [contrast cases](tests/tokens.test.ts). |
| Add a component | Implement it in [components.tsx](src/components.tsx), style it in [components.css](src/components.css), and export it from [index.ts](src/index.ts). |
| Add a catalog page | Add the ID, demo, and notes to [examples.tsx](src/examples.tsx), plus a copyable example in [snippets.ts](src/snippets.ts). TypeScript checks that each ID has all three. |
| Edit documentation views | [foundations.tsx](src/foundations.tsx) renders token examples. [main.tsx](src/main.tsx) handles navigation, search, theme, and downloads. [styles.css](src/styles.css) styles the catalog. |

Links use hash routes so they work under GitHub Pages. Example data stays in memory and resets when you leave the preview. Only the theme preference is stored locally under `satrio-ui-theme`.


## Troubleshooting

| Symptom | What to do |
| --- | --- |
| Node or npm is not found | Reopen the terminal after installing Node.js 24 and verify `node --version` |
| TypeScript test fails to load | Use Node.js 24 and run `npm ci` |
| Local page does not load | Keep the development or preview server open; use the exact URL and port Vite prints |
| Clipboard copying is blocked | Open the app on localhost or HTTPS, allow clipboard access, or use the displayed fallback |
| Copied components appear unstyled | Import the downloaded token CSS first, then the component CSS |
| A shared page opens at the wrong route | Keep the hash route, for example `/#/foundations/colors`; don't open built HTML directly from disk |

---

<div align="center">

<strong>Satrio UI Lab</strong><br>
<a href="https://satheoooo.github.io/satrio-ui-lab/">Live catalog</a> · <a href="docs/foundations.md">Foundations</a> · <a href="docs/components.md">Component API</a> · <a href="https://github.com/satheoooo">GitHub</a>

</div>
