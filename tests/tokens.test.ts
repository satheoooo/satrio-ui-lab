import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  colorFamilies,
  colorTokens,
  contrast,
  luminance,
  palettes,
  primitiveCss,
  shades,
  swatchInk,
} from "../src/tokens.ts";

test("all eight families export eleven ordered steps with readable swatch labels", () => {
  assert.deepEqual(colorFamilies, [
    "primary",
    "secondary",
    "tertiary",
    "neutral",
    "error",
    "warning",
    "success",
    "info",
  ]);
  assert.deepEqual(shades, [0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900]);
  for (const family of colorFamilies) {
    const values = palettes[family].values;
    assert.equal(values.length, shades.length);
    values.forEach((hex, index) => {
      assert.match(hex, /^#[0-9A-F]{6}$/);
      if (index) assert.ok(luminance(values[index - 1]) > luminance(hex), `${family} must get darker`);
      assert.ok(contrast(hex, swatchInk(hex)) >= 4.5, `${family}-${shades[index]} label contrast`);
      assert.ok(primitiveCss.includes(`--${family}-${shades[index]}: ${hex};`));
      const token = colorTokens[family][shades[index]];
      assert.equal(token.$type, "color");
      assert.equal(token.$value.colorSpace, "srgb");
      const roundTrip =
        "#" +
        token.$value.components
          .map((channel) =>
            Math.round(channel * 255)
              .toString(16)
              .padStart(2, "0"),
          )
          .join("")
          .toUpperCase();
      assert.equal(roundTrip, hex, "JSON and CSS exports must agree");
    });
  }
});

test("light and dark semantic pairs meet AA text and control contrast", () => {
  const theme = readFileSync(new URL("../src/theme.css", import.meta.url), "utf8");
  const primitive = Object.fromEntries(
    [...primitiveCss.matchAll(/(--[\w-]+): (#[A-F0-9]{6})/g)].map((match) => [match[1], match[2]]),
  );
  const blocks = [...theme.matchAll(/\{([^}]+)\}/g)];
  const resolved: Record<string, string> = { ...primitive };
  for (const [index, block] of blocks.entries()) {
    for (const match of block[1].matchAll(/(--[\w-]+): var\((--[\w-]+)\)/g)) {
      assert.ok(resolved[match[2]], `Undefined token ${match[2]}`);
      resolved[match[1]] = resolved[match[2]];
    }
    for (const [fg, bg] of [
      ["text", "bg"],
      ["muted", "bg"],
      ["muted", "raised"],
      ["muted", "subtle"],
      ["accent-ink", "accent"],
      ["accent-ink", "accent-hover"],
      ["accent-text", "accent-soft"],
      ...["success", "warning", "error", "info"].map((tone) => [tone, `${tone}-soft`]),
    ]) {
      assert.ok(
        contrast(resolved[`--${fg}`], resolved[`--${bg}`]) >= 4.5,
        `${index ? "Dark" : "Light"}: ${fg} / ${bg}`,
      );
    }
    for (const surface of ["bg", "panel", "raised"]) {
      assert.ok(
        contrast(resolved["--control-border"], resolved[`--${surface}`]) >= 3,
        `Control border / ${surface}`,
      );
      assert.ok(contrast(resolved["--focus"], resolved[`--${surface}`]) >= 3, `Focus / ${surface}`);
    }
  }
  assert.equal(blocks.length, 2);
});
