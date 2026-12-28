# Satrio UI Lab

[Open the lab](https://satheoooo.github.io/satrio-ui-lab/) · [Foundations](docs/foundations.md) · [Component API](docs/components.md)

A reference for building React interfaces across projects. **Foundations** covers colors, typography, spacing, radius, elevation, and motion. **Components** has 15 reusable React exports across 13 interactive pages. Use the sidebar search to find a control, try its states in **Preview**, then copy a TypeScript example from **Code**.

![Light theme showing the primary, secondary and tertiary color scales](docs/ui-lab-light.jpg)

<details>
<summary>Dark theme</summary>

![Dark theme showing the same primitive colors against dark surfaces](docs/ui-lab-dark.jpg)

</details>

## Run locally

Use Node.js 24, the version used by GitHub Actions. The test runner reads TypeScript directly.

```sh
npm ci
npm run dev
```

Run `npm test` locally for palette order, export consistency, and contrast checks. Run `npm run build` to type-check the app and tests and create `dist/`. Use `npm run preview` to inspect the built site. A push to `main` runs [the Pages workflow](.github/workflows/deploy.yml), which builds and deploys the site.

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

## Maintain the library

| Change | Files |
| --- | --- |
| Edit a shade or family | [tokens.ts](src/tokens.ts) is the source for swatches, CSS primitives, and JSON. Keep the values in shade order. |
| Change a theme pairing | Update [theme.css](src/theme.css), [the reference](docs/foundations.md), and the relevant [contrast cases](tests/tokens.test.ts). |
| Add a component | Implement it in [components.tsx](src/components.tsx), style it in [components.css](src/components.css), and export it from [index.ts](src/index.ts). |
| Add a catalog page | Add the ID, demo, and notes to [examples.tsx](src/examples.tsx), plus a copyable example in [snippets.ts](src/snippets.ts). TypeScript checks that each ID has all three. |
| Edit documentation views | [foundations.tsx](src/foundations.tsx) renders token examples. [main.tsx](src/main.tsx) handles navigation, search, theme, and downloads. [styles.css](src/styles.css) styles the catalog. |

Links use hash routes so they work under GitHub Pages. Example data stays in memory and resets when you leave the preview. Only the theme preference is stored locally under `satrio-ui-theme`.
