# Component API

[Setup and CSS import order](../README.md#reuse-in-another-project) · [React source](../src/components.tsx) · [Copyable examples](../src/snippets.ts)

The library exports 15 components. The catalog groups `TextField` with `Label` and `Checkbox` with `Radio`. The **Dialog** page demonstrates the `Modal` export. Use the **Code** tab on each page for a working TSX example.

## Actions and inputs

| Export | Contract | Behavior |
| --- | --- | --- |
| `Button` | Native button props, `variant`, `size`, `busy` | Defaults to primary, medium and `type="button"`. Set `type="submit"` explicitly. Busy disables repeat activation. Provide a loading label such as “Saving…”. |
| `Label` | Native label props and `required` | Match `htmlFor` to the control ID. The required marker is visual text. Set the native control's `required` attribute too. |
| `TextField` | Native input props plus `label`, optional `hint` and `error` | Generates an ID if omitted. An error replaces the hint and marks the input invalid. Pass validation results from the parent. |
| `Textarea` | Native textarea props plus the same field props | Four rows by default. Pass `rows` or `maxLength` to change constraints. |
| `Select` | `label`, unique string `options`, `onChange(value)` | Native single selection. Use `value` for a controlled selection or `defaultValue` for an initial choice. |
| `Checkbox` | Native checkbox props plus `label` and optional `hint` | Read `event.currentTarget.checked` in the change handler. |
| `Radio` | Native radio props plus `label` | Group inputs in a fieldset with a legend, a shared `name`, and distinct values. |
| `Switch` | `label`, boolean `checked`, `onChange(checked)`, optional `disabled` | Controlled setting. Unlike Checkbox, the callback receives a boolean directly. |

Button variants are `primary`, `secondary`, `tertiary`, `ghost`, and `danger`. Sizes are `sm`, `md`, and `lg`. Minimum heights are 36, 44, and 48px. Small buttons expand to 44px on coarse pointers and viewports up to 900px.

## Feedback, navigation and data

| Export | Contract | Behavior |
| --- | --- | --- |
| `Badge` | `tone`, children | Defaults to neutral. Include status text. |
| `Alert` | `title`, children, optional `tone` | Static notice. Defaults to info and accepts success, warning, or error. |
| `Toast` | `message`, `onDismiss()` | Keep mounted for polite announcements. Clear the message to dismiss. |
| `Tabs` | `label`, `items` with unique stable `id`, `label`, and `content` | Left, Right, Home, and End select a tab. Hidden panels stay mounted. |
| `Accordion` | `title`, children | Native disclosure. Enter or Space toggles it. |
| `Modal` | `open`, `title`, `onClose()`, children, optional `className` | Keep mounted, set `open` to false when asked to close. Escape, the close button, and a backdrop click request dismissal. The browser restores focus. |
| `DataTable` | `rows: Row[]`, optional `caption` | A people table with local filtering and name sorting. Names must be unique. Each row has a name, role, and status of Active, Pending, or Archived. |

The [public entry](../src/index.ts) also exports the `Variant`, `Tone`, and `Row` types. The live examples use local state. Connect your own submit and persistence handlers when adopting them.
