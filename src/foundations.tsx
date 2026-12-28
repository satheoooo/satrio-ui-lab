import { useState } from "react";
import { Button } from "./components";
import { colorFamilies, palettes, shades, swatchInk } from "./tokens";

export const foundations = [
  {
    id: "colors",
    title: "Colors",
    description:
      "Choose a shade to copy its value, or use semantic tokens for colors that adapt to the theme.",
  },
  {
    id: "typography",
    title: "Typography",
    description: "A readable type scale that gives every heading, label, and line of text a clear role.",
  },
  {
    id: "spacing",
    title: "Spacing",
    description:
      "A four-pixel rhythm. Use smaller steps to connect elements and larger steps to separate ideas.",
  },
  {
    id: "radius",
    title: "Radius & elevation",
    description:
      "Shape distinguishes controls from containers. Elevation explains which surface sits above another.",
  },
  {
    id: "motion",
    title: "Motion",
    description:
      "Quiet feedback, without slowing down the work. Frequent navigation and keyboard actions stay immediate.",
  },
] as const;

export function ColorPage({ semantic, onCopy }: { semantic: boolean; onCopy: (value: string) => void }) {
  const [format, setFormat] = useState("HEX");
  return (
    <>
      <div className="content-toolbar">
        <nav className="view-links" aria-label="Color token layer">
          <a href="#/foundations/colors" aria-current={!semantic ? "page" : undefined}>
            Primitives <span>{colorFamilies.length * shades.length}</span>
          </a>
          <a href="#/foundations/colors?view=semantic" aria-current={semantic ? "page" : undefined}>
            Semantic tokens
          </a>
        </nav>
        {semantic ? (
          <span className="toolbar-hint">Select a token to copy its CSS variable</span>
        ) : (
          <label className="copy-format">
            Copy as
            <select value={format} onChange={(e) => setFormat(e.target.value)} name="color-format">
              <option>HEX</option>
              <option>CSS variable</option>
            </select>
          </label>
        )}
      </div>
      {semantic ? (
        <>
          <div className="semantic-intro">
            <h2>Theme roles</h2>
            <p>
              Primitives describe a color. Semantic tokens describe its job. Use these aliases in
              components so light and dark themes stay consistent.
            </p>
          </div>
          <div className="semantic-table">
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Purpose</th>
                  <th>CSS variable</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["--bg", "Page canvas"],
                  ["--panel", "Component surface"],
                  ["--raised", "Secondary surface"],
                  ["--subtle", "Subtle backgrounds"],
                  ["--text", "Primary text"],
                  ["--muted", "Supporting text"],
                  ["--border", "Decorative dividers"],
                  ["--control-border", "Input boundaries"],
                  ["--accent", "Primary action"],
                  ["--accent-hover", "Primary action on hover"],
                  ["--accent-soft", "Selected surface"],
                  ["--accent-ink", "Text on primary action"],
                  ["--accent-text", "Selected navigation and links"],
                  ["--success", "Positive feedback"],
                  ["--warning", "Caution"],
                  ["--error", "Errors and destructive actions"],
                  ["--info", "Informational feedback"],
                  ...["success", "warning", "error", "info"].map((tone) => [
                    `--${tone}-soft`,
                    `Background for ${tone} messages`,
                  ]),
                  ["--focus", "Keyboard focus ring"],
                ].map(([token, purpose]) => (
                  <tr key={token}>
                    <td>
                      <button
                        aria-label={`Copy var(${token})`}
                        className="token-name"
                        onClick={() => onCopy(`var(${token})`)}
                      >
                        {token}
                      </button>
                    </td>
                    <td>{purpose}</td>
                    <td>
                      <span className="semantic-swatch" style={{ background: `var(${token})` }} />
                      <code>var({token})</code>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="guidance">
            <h3>Primary action example</h3>
            <code>background: var(--accent); color: var(--accent-ink);</code>
            <p>
              The CSS export includes primitive colors, semantic aliases, both themes, and shared
              spacing, radius, and motion tokens.
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="palette-list">
            {colorFamilies.map((family) => (
              <section className="palette" key={family} aria-labelledby={`palette-${family}`}>
                <div className="palette-heading">
                  <div className="palette-title">
                    <h2 id={`palette-${family}`}>{family[0].toUpperCase() + family.slice(1)}</h2>
                    <span className="palette-description">{palettes[family].description}</span>
                  </div>
                </div>
                <div className="swatch-grid">
                  {shades.map((shade, index) => {
                    const hex = palettes[family].values[index];
                    const value = format === "HEX" ? hex : `var(--${family}-${shade})`;
                    return (
                      <button
                        type="button"
                        className="color-swatch"
                        key={shade}
                        aria-label={`Copy ${family} ${shade}: ${value}`}
                        onClick={() => onCopy(value)}
                      >
                        <span
                          className="swatch-color"
                          style={{ background: hex, color: swatchInk(hex) }}
                        >
                          {shade === 500 && <span className="base-mark">Base</span>}
                          <span className="swatch-copy" aria-hidden="true">
                            Copy
                          </span>
                        </span>
                        <span className="swatch-step">{shade}</span>
                        <code>{hex}</code>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
          <div className="guidance">
            <h3>Text contrast</h3>
            <p>
              Use 500 as the base shade. For white text on blue, use primary 600 to reach a contrast
              ratio of at least 4.5:1.
            </p>
            <a href="#/foundations/colors?view=semantic">View the semantic pairings</a>
          </div>
        </>
      )}
    </>
  );
}

export function FoundationPage({ id }: { id: string }) {
  const [presses, setPresses] = useState(0);
  if (id === "typography")
    return (
      <>
        <div className="type-intro">
          <span>Aa</span>
          <div>
            <h2>System sans</h2>
            <p>
              Native to the platform, familiar to read. No font download or layout shift from a late web
              font.
            </p>
            <code>system-ui, -apple-system, Segoe UI, sans-serif</code>
          </div>
        </div>
        <div className="type-scale">
          {[
            ["Display", 48, 600, "Build with a shared language."],
            ["Heading 1", 40, 600, "The start of something consistent."],
            ["Heading 2", 24, 600, "Every detail has a role."],
            ["Heading 3", 18, 600, "Designed to work together."],
            ["Body", 16, 400, "Good interfaces make the next step clear."],
            ["Label", 14, 500, "A clear label makes a useful control."],
            ["Caption", 12, 400, "Supporting details, right where you need them."],
          ].map(([name, size, weight, text]) => (
            <div className="type-row" key={name}>
              <div>
                <strong>{name}</strong>
                <code>
                  {size}px / {weight}
                </code>
              </div>
              <p
                style={{
                  fontSize: `${size}px`,
                  fontWeight: weight,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
        <div className="guidance">
          <h3>Keep technical values recognizable.</h3>
          <p>
            Monospace is reserved for token names, HEX values, and code. Labels and body text use the
            same sans-serif family as the interface.
          </p>
        </div>
      </>
    );
  if (id === "spacing")
    return (
      <>
        <div className="measure-list">
          {[4, 8, 12, 16, 24, 32, 48, 64].map((value) => (
            <div className="measure-row" key={value}>
              <code>--space-{value / 4}</code>
              <div>
                <span className="measure-bar" style={{ width: `var(--space-${value / 4})` }} />
              </div>
              <span>{value}px</span>
              <small>
                {value <= 12
                  ? "Within controls"
                  : value <= 24
                    ? "Between related elements"
                    : "Between sections"}
              </small>
            </div>
          ))}
        </div>
        <div className="spacing-example">
          <h2>Spacing creates relationships.</h2>
          <div className="spacing-layout">
            <div>
              <span className="measurement">16px padding</span>
              <strong>A component group</strong>
              <p>Keep labels close to their controls. Give separate tasks more room to breathe.</p>
            </div>
            <code>24px gap</code>
            <div>
              <span className="measurement">16px padding</span>
              <strong>A related group</strong>
              <p>Use the same spacing steps across forms, navigation, and content.</p>
            </div>
          </div>
        </div>
      </>
    );
  if (id === "radius")
    return (
      <>
        <h2 className="subheading">Corner radius</h2>
        <div className="radius-grid">
          {[
            ["Small", "sm", "4px", "Badges and compact details"],
            ["Medium", "md", "8px", "Buttons, fields, and controls"],
            ["Large", "lg", "12px", "Preview panels and dialogs"],
          ].map(([name, token, size, purpose]) => (
            <div key={token}>
              <div className="radius-example" style={{ borderRadius: `var(--radius-${token})` }}>
                {size}
              </div>
              <h3>{name}</h3>
              <code>--radius-{token}</code>
              <p>{purpose}</p>
            </div>
          ))}
        </div>
        <h2 className="subheading">Elevation</h2>
        <div className="radius-grid">
          {[
            ["Resting", "sm", "Small separation for a control."],
            ["Raised", "raised", "A surface above nearby content."],
            ["Overlay", "overlay", "Dialogs and floating feedback."],
          ].map(([name, token, purpose]) => (
            <div key={token}>
              <div className="elevation-example" style={{ boxShadow: `var(--shadow-${token})` }}>
                {name}
              </div>
              <code>--shadow-{token}</code>
              <p>{purpose}</p>
            </div>
          ))}
        </div>
      </>
    );
  return (
    <>
      <div className="motion-preview">
        <div>
          <h2>Button press</h2>
          <p>
            Press and hold the button to see the pointer feedback. Keyboard activation stays immediate.
          </p>
          <p aria-live="polite">{presses} preview presses</p>
        </div>
        <Button onClick={() => setPresses((value) => value + 1)}>Press to preview</Button>
      </div>
      <div className="semantic-table">
        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Value</th>
              <th>Use</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>--duration-press</code>
              </td>
              <td>120ms</td>
              <td>Pointer press feedback</td>
            </tr>
            <tr>
              <td>
                <code>--duration-state</code>
              </td>
              <td>160ms</td>
              <td>State feedback</td>
            </tr>
            <tr>
              <td>
                <code>--duration-overlay</code>
              </td>
              <td>200ms</td>
              <td>Budget for occasional overlays</td>
            </tr>
            <tr>
              <td>
                <code>--ease-out</code>
              </td>
              <td>
                <code>cubic-bezier(0.23, 1, 0.32, 1)</code>
              </td>
              <td>Immediate response, gentle settling</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="guidance">
        <h3>Reduced motion</h3>
        <p>
          No animated page navigation, looping decoration, or entrance sequences. Reduced-motion removes
          movement. A spinner only runs during the short loading example.
        </p>
      </div>
    </>
  );
}
