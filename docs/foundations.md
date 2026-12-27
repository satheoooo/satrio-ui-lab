# Design foundations

This specification maps directly to the CSS tokens and component state system. It can be recreated as a Figma variable collection with two modes (Dark and Light).

| Semantic variable | Dark | Light |
| --- | --- | --- |
| Canvas | #10141B | #F7F9FC |
| Surface | #171D27 | #FFFFFF |
| Raised | #202937 | #EDF2F9 |
| Text | #F3F6FA | #172335 |
| Muted text | #A1AFC2 | #526175 |
| Border | #303B4B | #D6DFE9 |
| Control border | #65768E | #788799 |
| Accent | #84B7FF | #155DC0 |
| On accent | #10233D | #FFFFFF |
| Success | #91DFB4 | #146940 |
| Warning | #F5CC85 | #855808 |
| Danger | #FFB4B4 | #A02935 |

- Typography: Inter (system sans fallback); 11px labels, 12px secondary text, 14px body, 21–24px headings, fluid display type.
- Spacing: four-pixel base; 4, 8, 12, 16, 24, 32px.
- Radius: 7–8px inputs/actions, 12px gallery cards, pill for status and switch.
- Motion: 180–220ms transitions, with reduced-motion overrides.
- Layout: desktop sidebar with two-column gallery, collapsible navigation and single-column gallery on small screens.

## Figma state mapping

Create a component set for each reusable primitive. Bind fill/stroke/text to semantic variables and use auto layout; expose label properties where relevant.

| Component | Variant properties / examples |
| --- | --- |
| Button | Variant: primary / secondary / ghost / danger; State: default / hover / pressed / focus / disabled / loading |
| Text field | State: empty / filled / focus / invalid / disabled; Label, helper text, value |
| Select | Default / focus; options shown using the native selector |
| Switch | Checked: true / false; focus |
| Badge | Tone: neutral / success / warning / info |
| Dialog | Open / closed; title, content and footer |
| Toast | Visible / hidden; message and dismiss |
| Data table | Default / filtered / empty; name ascending / descending |

## QA checklist

- Light and dark themes preserve readability.
- Keyboard can reach all interactive controls; focus is visible.
- Native dialog closes via Escape and returns focus to the opener.
- Form validation, loading, status, filter and sort demonstrate real state changes.
- Usage examples are visible in the playground.
- Reduced motion preference is respected.
- No real user information enters or leaves the static app.

A native Figma library is not included in this repository yet; this is the Figma-ready mapping for a future handoff.
