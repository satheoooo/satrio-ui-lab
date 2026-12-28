# Foundations

[Open Colors](https://satheoooo.github.io/satrio-ui-lab/#/foundations/colors) · [Use the components](components.md) · [Project setup](../README.md#reuse-in-another-project)

## Color primitives

[The palette](../src/tokens.ts) defines eight families with eleven steps each. The steps are `0`, `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, and `900`. Each scale gets darker from left to right. Only neutral 0 is pure white. Primitive values stay fixed when the mode changes.

| Family | 500 | Use |
| --- | --- | --- |
| Primary | `#3B82F6` | Brand blue and emphasis |
| Secondary | `#6366F1` | Complementary indigo |
| Tertiary | `#14B8A6` | Additional teal accents |
| Neutral | `#64748B` | Text, surfaces, and boundaries |
| Error | `#EF4444` | Invalid entries and destructive actions |
| Warning | `#F59E0B` | Attention and pending states |
| Success | `#22C55E` | Completed actions |
| Info | `#0EA5E9` | Informational messages |

Use **Copy as** to switch between a HEX value and a CSS reference, for example `var(--primary-500)`. Choose a swatch to copy it. Under **Semantic tokens**, choose a name to copy its role, such as `var(--accent)`.

## Semantic colors

[theme.css](../src/theme.css) maps each role to a primitive. Light mode is the default. The dark overrides apply when the root element has `data-theme="dark"`. A component can use the same declaration in both modes.

```css
.action {
  background: var(--accent);
  color: var(--accent-ink);
  border-radius: var(--radius-md);
  padding: var(--space-2) var(--space-4);
}
```

| Role | Light | Dark |
| --- | --- | --- |
| `--bg`, `--panel` | neutral 0 | neutral 900 |
| `--raised`, `--subtle` | neutral 50, 100 | neutral 800, 700 |
| `--text`, `--muted` | neutral 900, 600 | neutral 50, 300 |
| `--border`, `--control-border` | neutral 200, 500 | neutral 700, 400 |
| `--accent`, `--accent-hover` | primary 600, 700 | primary 400, 300 |
| `--accent-ink` | neutral 0 | neutral 900 |
| `--accent-soft`, `--accent-text` | primary 50, 700 | primary 900, 200 |
| `--focus` | primary 600 | primary 300 |
| `--error`, `--success`, `--info` | respective 700 | respective 300 |
| `--warning` | warning 800 | warning 300 |
| Feedback backgrounds, e.g. `--error-soft` | respective 50 | respective 900 |

Primary 500 works as a brand swatch. White body text needs a deeper fill, so primary actions use 600 in light mode. The [token tests](../tests/tokens.test.ts) check selected text pairs at 4.5:1 and focus and control boundaries at 3:1. Check new combinations separately.

## Type, geometry and motion

- System sans keeps controls familiar on each platform. The typography page shows display, three heading sizes, body, label, and caption at 48, 40, 24, 18, 16, 14, and 12px. Monospace distinguishes token names, values, and code.
- The spacing suffix counts 4px units. Steps 1, 2, 3, 4, 6, 8, 12, and 16 map to 4, 8, 12, 16, 24, 32, 48, and 64px.
- Use small (4px) corners for badges, medium (8px) for controls, and large (12px) for panels. Raised feedback and modal overlays use separate shadows to indicate depth.
- Pointer presses use 120ms with `--ease-out`. The state and overlay budgets are 160ms and 200ms. Keyboard navigation stays immediate. Reduced motion removes press movement and spinner rotation.

## Handoff

**Download CSS** includes the primitive variables and the contents of `theme.css`. **Download JSON** contains the 88 primitive colors under `color.<family>.<step>`. Each token has a color type, normalized sRGB channels, and alpha 1. The JSON does not include semantic aliases or component styles.

For Figma, map the primitive collection to names like `color/primary/500`. Create a second collection with Light and Dark modes using the table above. Bind component fills and strokes to those roles. Button variant names describe action priority, so the secondary button uses a neutral outline and the tertiary button uses a soft primary surface. The catalog exports tokens only. It does not create or update a Figma library.
