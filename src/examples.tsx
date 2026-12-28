import { useEffect, useRef, useState } from "react";
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Checkbox,
  DataTable,
  Label,
  Modal,
  Radio,
  Select,
  Switch,
  Tabs,
  Textarea,
  TextField,
  Toast,
  type Variant,
} from "./components";

export const componentEntries = [
  {
    id: "button",
    title: "Button",
    description: "Clear actions, consistent hierarchy. One primary action per context.",
  },
  {
    id: "textfield",
    title: "Input & label",
    description: "Collect information with visible labels, helpful hints, and clear validation.",
  },
  {
    id: "textarea",
    title: "Textarea",
    description: "Give longer answers enough room, with a visible character limit.",
  },
  { id: "select", title: "Select", description: "Choose one option from a short, familiar list." },
  {
    id: "checkbox",
    title: "Checkbox & radio",
    description: "Use checkboxes for independent choices and radios for one choice in a group.",
  },
  {
    id: "switch",
    title: "Switch",
    description: "Change a setting immediately. Keep the label independent of its state.",
  },
  {
    id: "badge",
    title: "Badge",
    description: "A compact status label. Text communicates meaning alongside color.",
  },
  { id: "alert", title: "Alert", description: "Put important context next to the action it affects." },
  {
    id: "tabs",
    title: "Tabs",
    description: "Organize related content with a single visible panel and keyboard navigation.",
  },
  { id: "accordion", title: "Accordion", description: "Reveal supporting detail when it is needed." },
  {
    id: "modal",
    title: "Dialog",
    description: "Focus on one task, with a clear way to finish or cancel.",
  },
  {
    id: "toast",
    title: "Toast",
    description: "Brief, dismissible feedback that does not interrupt the current task.",
  },
  {
    id: "table",
    title: "Data table",
    description: "Compare structured records, filter the list, and change the sort order.",
  },
] as const;

export type ComponentId = (typeof componentEntries)[number]["id"];

const notes: Record<ComponentId, string[]> = {
  button: [
    "Primary / secondary / tertiary / ghost / danger",
    "Small 36px / medium 44px / large 48px",
    "Disabled and busy states block repeated actions. The default type is button.",
  ],
  textfield: [
    "Label, hint, required, error, and disabled states",
    "Accepts native input props, including ref, name, and autoComplete.",
    "Errors and hints are connected with aria-describedby.",
  ],
  textarea: [
    "Native resizable textarea with label and helper text",
    "Accepts native textarea props, including maxLength and rows.",
  ],
  select: [
    "Native selection supports touch, keyboard, and platform menus.",
    "onChange receives the selected string value.",
  ],
  checkbox: [
    "Native checkbox and radio inputs support controlled or uncontrolled state.",
    "Radio buttons share a name inside a labelled fieldset.",
  ],
  switch: [
    "Controlled checked / onChange interface",
    "Space toggles the switch. Disabled switches cannot be changed.",
  ],
  badge: [
    "Neutral / success / warning / error / info",
    "Use a descriptive label; do not rely on color alone.",
  ],
  alert: [
    "Success / warning / error / info",
    "Static notices do not announce on page load. For dynamic messages, use a live region.",
  ],
  tabs: [
    "Arrow Left / Right, Home, and End move between tabs.",
    "Inactive panels stay mounted to preserve form state.",
  ],
  accordion: [
    "Native details / summary elements",
    "Enter or Space toggles content without custom keyboard handlers.",
  ],
  modal: [
    "Native dialog traps focus and supports Escape.",
    "Focus returns to the trigger when dismissed. Clicking inside padding does not dismiss.",
  ],
  toast: [
    "Polite live-region announcements",
    "Notifications stay visible until dismissed, with no reading time limit.",
  ],
  table: [
    "Case-insensitive filter and ascending / descending name sort",
    "Includes empty states and aria-sort. Supply unique names as row keys.",
  ],
};

export function ComponentNotes({ id }: { id: ComponentId }) {
  return (
    <div className="usage-notes">
      <h2>Usage notes</h2>
      <ul>
        {notes[id].map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
}

export const demos = {
  button: ButtonDemo,
  textfield: TextFieldDemo,
  textarea: TextareaDemo,
  select: SelectDemo,
  checkbox: CheckboxDemo,
  switch: SwitchDemo,
  badge: BadgeDemo,
  alert: AlertDemo,
  tabs: TabsDemo,
  accordion: AccordionDemo,
  modal: ModalDemo,
  toast: ToastDemo,
  table: TableDemo,
} satisfies Record<ComponentId, () => React.JSX.Element>;

function ButtonDemo() {
  const [busy, setBusy] = useState(false);
  const [clicks, setClicks] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <div className="demo-stack">
      <div>
        <h2>Variants</h2>
        <div className="demo-row">
          {(["primary", "secondary", "tertiary", "ghost", "danger"] as Variant[]).map((variant) => (
            <Button key={variant} variant={variant} onClick={() => setClicks((value) => value + 1)}>
              {variant[0].toUpperCase() + variant.slice(1)}
            </Button>
          ))}
        </div>
        <p className="demo-caption" aria-live="polite">
          Interaction demo · {clicks} button presses
        </p>
      </div>
      <div>
        <h2>Sizes</h2>
        <div className="demo-row">
          {(["sm", "md", "lg"] as const).map((size) => (
            <Button
              key={size}
              size={size}
              variant="secondary"
              onClick={() => setClicks((value) => value + 1)}
            >
              {size === "sm" ? "Small" : size === "md" ? "Medium" : "Large"}
            </Button>
          ))}
        </div>
      </div>
      <div>
        <h2>States</h2>
        <div className="demo-row">
          <Button
            busy={busy}
            onClick={() => {
              setBusy(true);
              timer.current = setTimeout(() => setBusy(false), 1200);
            }}
          >
            {busy ? "Loading…" : "Simulate loading"}
          </Button>
          <Button disabled>Disabled</Button>
        </div>
        <p className="demo-caption">Loading is simulated for 1.2 seconds.</p>
      </div>
    </div>
  );
}

function TextFieldDemo() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  return (
    <div className="form-demo">
      <TextField
        label="Email address"
        name="email"
        type="email"
        autoComplete="email"
        spellCheck={false}
        placeholder="you@example.com…"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        onBlur={() => setTouched(true)}
        error={
          touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
            ? "Enter a valid email, such as you@example.com."
            : undefined
        }
        hint="Leave the field to check its format. Nothing is submitted."
      />
      <TextField
        label="Disabled input"
        name="disabled-example"
        disabled
        placeholder="Unavailable in this example…"
      />
      <div className="field">
        <Label htmlFor="label-example">Standalone label</Label>
        <input
          id="label-example"
          name="label-example"
          autoComplete="off"
          placeholder="Click the label to focus this input…"
        />
      </div>
    </div>
  );
}

function TextareaDemo() {
  const [text, setText] = useState("");
  return (
    <Textarea
      label="Project notes"
      name="notes"
      autoComplete="off"
      placeholder="Describe the interface you want to build…"
      value={text}
      onChange={(event) => setText(event.target.value)}
      maxLength={240}
      hint={`${text.length} / 240 characters`}
    />
  );
}

function SelectDemo() {
  const [role, setRole] = useState("Designer");
  return (
    <div className="form-demo">
      <Select
        label="Team role"
        name="role"
        options={["Designer", "Engineer", "Product manager", "Researcher"]}
        value={role}
        onChange={setRole}
      />
      <p className="demo-caption">
        Selected role: <strong>{role}</strong>
      </p>
      <Select
        label="Disabled select"
        options={["Unavailable"]}
        value="Unavailable"
        onChange={() => {}}
        disabled
      />
    </div>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(true);
  const [visibility, setVisibility] = useState("private");
  return (
    <div className="demo-columns">
      <fieldset>
        <legend>Independent choices</legend>
        <Checkbox
          label="Product updates"
          hint="Receive a summary of changes."
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        <Checkbox label="Weekly digest" />
        <Checkbox label="Managed by your team" disabled defaultChecked />
      </fieldset>
      <fieldset>
        <legend>Workspace visibility</legend>
        {["private", "team", "public"].map((value) => (
          <Radio
            key={value}
            name="visibility"
            label={value[0].toUpperCase() + value.slice(1)}
            value={value}
            checked={visibility === value}
            onChange={() => setVisibility(value)}
          />
        ))}
        <p className="demo-caption">Selected: {visibility}</p>
      </fieldset>
    </div>
  );
}

function SwitchDemo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <div className="form-demo">
      <Switch label="Email notifications" checked={enabled} onChange={setEnabled} />
      <p className="demo-caption" aria-live="polite">
        Notifications are {enabled ? "enabled" : "disabled"} in this demo.
      </p>
      <Switch label="Managed setting" checked={true} onChange={() => {}} disabled />
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="demo-row">
      <Badge>Draft</Badge>
      <Badge tone="success">Published</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="error">Failed</Badge>
      <Badge tone="info">In review</Badge>
    </div>
  );
}

function AlertDemo() {
  return (
    <div className="demo-stack">
      <p className="demo-caption">Example messages for each feedback state.</p>
      <Alert tone="info" title="A little context">
        Use semantic tokens to support both themes.
      </Alert>
      <Alert tone="success" title="Changes saved">
        Your settings are up to date.
      </Alert>
      <Alert tone="warning" title="Unsaved changes">
        Save your work before leaving this page.
      </Alert>
      <Alert tone="error" title="Upload failed">
        Check your connection, then try again.
      </Alert>
    </div>
  );
}

function TabsDemo() {
  const [enabled, setEnabled] = useState(true);
  return (
    <Tabs
      label="Project details"
      items={[
        {
          id: "overview",
          label: "Overview",
          content: (
            <p>
              Shared foundations keep every screen consistent. Start with tokens, then compose
              components.
            </p>
          ),
        },
        {
          id: "settings",
          label: "Settings",
          content: <Switch label="Email notifications" checked={enabled} onChange={setEnabled} />,
        },
        {
          id: "activity",
          label: "Activity",
          content: <p>This preview keeps the notification setting while you switch tabs.</p>,
        },
      ]}
    />
  );
}

function AccordionDemo() {
  return (
    <div className="demo-stack compact">
      <Accordion title="When should I use semantic tokens?">
        Use semantic tokens inside components. Their role stays the same while their color adapts to the
        theme.
      </Accordion>
      <Accordion title="How are the color steps organized?">
        0 is the lightest tint, followed by 50 and 100 through 900. Higher values are darker. Check
        contrast for each foreground and background pair.
      </Accordion>
      <Accordion title="Can I use these components in another project?">
        Copy components.tsx and components.css. Import the exported token CSS before the component styles
        in your React 19 app.
      </Accordion>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const [project, setProject] = useState("");
  const [projects, setProjects] = useState<string[]>([]);
  return (
    <div className="demo-stack">
      <div>
        <Button onClick={() => setOpen(true)}>Create demo project</Button>
        <p className="demo-caption">Projects exist only in this preview until you leave the page.</p>
      </div>
      {projects.length > 0 && (
        <div aria-live="polite">
          <h2>Created in this preview</h2>
          <ul>
            {projects.map((name, index) => (
              <li key={index}>{name}</li>
            ))}
          </ul>
        </div>
      )}
      <Modal open={open} title="Create demo project" onClose={() => setOpen(false)}>
        <p className="muted">Choose a name. This example keeps the result in memory only.</p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (!project.trim()) {
              event.currentTarget.querySelector("input")?.focus();
              return;
            }
            setProjects((values) => [...values, project.trim()]);
            setProject("");
            setOpen(false);
          }}
        >
          <TextField
            label="Project name"
            name="project-name"
            autoComplete="off"
            required
            maxLength={80}
            value={project}
            onChange={(event) => setProject(event.target.value)}
            placeholder="Your project name…"
            error={
              project && !project.trim()
                ? "Enter a name with at least one visible character."
                : undefined
            }
          />
          <div className="dialog-actions">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Create project</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function ToastDemo() {
  const [message, setMessage] = useState("");
  return (
    <>
      <div>
        <Button
          onClick={() => setMessage("This is a sample notification. You can dismiss it when ready.")}
        >
          Show sample notification
        </Button>
        <p className="demo-caption">A persistent, polite announcement. No save action is simulated.</p>
      </div>
      <Toast message={message} onDismiss={() => setMessage("")} />
    </>
  );
}

function TableDemo() {
  return (
    <DataTable
      caption="Sample people · demonstration data"
      rows={[
        { name: "Example designer", role: "Designer", status: "Active" },
        { name: "Example engineer", role: "Engineer", status: "Active" },
        { name: "Example manager", role: "Product manager", status: "Pending" },
        { name: "Example researcher", role: "Researcher", status: "Archived" },
      ]}
    />
  );
}
