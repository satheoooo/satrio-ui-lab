import type { ComponentId } from "./examples";

export const snippets: Record<ComponentId, string> = {
  button: `import { Button } from "./components";

export function Actions() {
  return <Button onClick={() => window.print()}>Print page</Button>;
}`,
  textfield: `import { TextField } from "./components";

export function EmailField() {
  return <TextField label="Email address" name="email"
    type="email" autoComplete="email" required
    hint="Use an address you can access." />;
}

// Label is also available for custom controls:
// import { Label } from "./components";
// <Label htmlFor="custom-input">Project name</Label>`,
  textarea: `import { Textarea } from "./components";

export function Notes() {
  return <Textarea label="Project notes" name="notes"
    maxLength={240} hint="Up to 240 characters." />;
}`,
  select: `import { useState } from "react";
import { Select } from "./components";

export function RolePicker() {
  const [role, setRole] = useState("Designer");
  return <Select label="Team role" name="role"
    options={["Designer", "Engineer", "Product manager"]}
    value={role} onChange={setRole} />;
}`,
  checkbox: `import { Checkbox, Radio } from "./components";

export function Preferences() {
  return <>
    <Checkbox name="updates" label="Product updates" />
    <fieldset>
      <legend>Workspace visibility</legend>
      <Radio name="visibility" value="private" label="Private" defaultChecked />
      <Radio name="visibility" value="team" label="Team" />
    </fieldset>
  </>;
}`,
  switch: `import { useState } from "react";
import { Switch } from "./components";

export function Notifications() {
  const [enabled, setEnabled] = useState(true);
  return <Switch label="Email notifications"
    checked={enabled} onChange={setEnabled} />;
}`,
  badge: `import { Badge } from "./components";

export function Status() {
  return <Badge tone="success">Published</Badge>;
}`,
  alert: `import { Alert } from "./components";

export function UnsavedNotice() {
  return <Alert tone="warning" title="Unsaved changes">
    Save your work before leaving this page.
  </Alert>;
}`,
  tabs: `import { Tabs } from "./components";

export function ProjectTabs() {
  return <Tabs label="Project details" items={[
    { id: "overview", label: "Overview", content: <p>Project overview.</p> },
    { id: "settings", label: "Settings", content: <p>Project settings.</p> },
  ]} />;
}`,
  accordion: `import { Accordion } from "./components";

export function TokenHelp() {
  return <Accordion title="When should I use semantic tokens?">
    Use semantic tokens in components so colors adapt to the theme.
  </Accordion>;
}`,
  modal: `import { useState } from "react";
import { Button, Modal } from "./components";

export function ProjectDialog() {
  const [open, setOpen] = useState(false);
  return <>
    <Button onClick={() => setOpen(true)}>Open dialog</Button>
    <Modal open={open} title="Project details" onClose={() => setOpen(false)}>
      <p>Your project content goes here.</p>
      <Button onClick={() => setOpen(false)}>Done</Button>
    </Modal>
  </>;
}`,
  toast: `import { useState } from "react";
import { Button, Toast } from "./components";

export function NotificationDemo() {
  const [message, setMessage] = useState("");
  return <>
    <Button onClick={() => setMessage("This is a sample notification.")}>
      Show notification
    </Button>
    <Toast message={message} onDismiss={() => setMessage("")} />
  </>;
}`,
  table: `import { DataTable, type Row } from "./components";

const sampleRows: Row[] = [
  { name: "Example designer", role: "Designer", status: "Active" },
  { name: "Example engineer", role: "Engineer", status: "Pending" },
];

export function People() {
  return <DataTable rows={sampleRows} />;
}`,
};
