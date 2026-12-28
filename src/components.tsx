import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type InputHTMLAttributes,
  type LabelHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";

export type Variant = "primary" | "secondary" | "tertiary" | "ghost" | "danger";
export type Tone = "neutral" | "success" | "warning" | "error" | "info";

/** Defaults to type="button". Set type="submit" for the form action. */
export function Button({
  variant = "primary",
  size = "md",
  busy = false,
  children,
  className = "",
  disabled,
  type = "button",
  ...props
}: ComponentPropsWithRef<"button"> & { variant?: Variant; size?: "sm" | "md" | "lg"; busy?: boolean }) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={`ui-button ${variant} size-${size} ${className}`}
    >
      {busy && <span className="spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function Label({
  required,
  children,
  className = "",
  ...props
}: LabelHTMLAttributes<HTMLLabelElement> & { required?: boolean }) {
  return (
    <label {...props} className={`ui-label ${className}`}>
      {children}
      {required && <span className="required-mark"> (required)</span>}
    </label>
  );
}

/** An error replaces the hint while preserving any external description IDs. */
type FieldProps = { label: string; hint?: string; error?: string };
export function TextField({
  label,
  hint,
  error,
  id,
  "aria-describedby": describedBy,
  ...props
}: ComponentPropsWithRef<"input"> & FieldProps) {
  const generated = useId();
  const inputId = id || generated;
  const description =
    [describedBy, error || hint ? `${inputId}-help` : undefined].filter(Boolean).join(" ") || undefined;
  return (
    <div className="field">
      <Label htmlFor={inputId} required={props.required}>
        {label}
      </Label>
      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={description}
      />
      {(error || hint) && (
        <small id={`${inputId}-help`} className={error ? "error" : "muted"}>
          {error || hint}
        </small>
      )}
    </div>
  );
}

export function Textarea({
  label,
  hint,
  error,
  id,
  "aria-describedby": describedBy,
  ...props
}: ComponentPropsWithRef<"textarea"> & FieldProps) {
  const generated = useId();
  const inputId = id || generated;
  return (
    <div className="field">
      <Label htmlFor={inputId} required={props.required}>
        {label}
      </Label>
      <textarea
        rows={4}
        {...props}
        id={inputId}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={
          [describedBy, error || hint ? `${inputId}-help` : undefined].filter(Boolean).join(" ") ||
          undefined
        }
      />
      {(error || hint) && (
        <small id={`${inputId}-help`} className={error ? "error" : "muted"}>
          {error || hint}
        </small>
      )}
    </div>
  );
}

/** Single selection. onChange receives the selected option's string value. */
export function Select({
  label,
  options,
  onChange,
  id,
  ...props
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange" | "multiple"> & {
  label: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  const generated = useId();
  const inputId = id || generated;
  return (
    <div className="field">
      <Label htmlFor={inputId} required={props.required}>
        {label}
      </Label>
      <select {...props} id={inputId} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export function Checkbox({
  label,
  hint,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string; hint?: string }) {
  const id = useId();
  return (
    <label className="choice">
      <input
        {...props}
        type="checkbox"
        aria-describedby={
          [props["aria-describedby"], hint ? id : undefined].filter(Boolean).join(" ") || undefined
        }
      />
      <span>
        <strong>{label}</strong>
        {hint && <small id={id}>{hint}</small>}
      </span>
    </label>
  );
}

export function Radio({
  label,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & { label: string }) {
  return (
    <label className="choice">
      <input {...props} type="radio" />
      <span>{label}</span>
    </label>
  );
}

export function Switch({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <label className="switch-row">
      <span>{label}</span>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="switch-track" aria-hidden="true">
        <span />
      </span>
    </label>
  );
}

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`badge tone-${tone}`}>{children}</span>;
}

export function Alert({
  tone = "info",
  title,
  children,
}: {
  tone?: Exclude<Tone, "neutral">;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={`ui-alert tone-${tone}`}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}

/** Use stable, unique item IDs. Hidden panels keep their local state. */
export function Tabs({
  label,
  items,
}: {
  label: string;
  items: { id: string; label: string; content: ReactNode }[];
}) {
  const baseId = useId();
  const [active, setActive] = useState(items[0]?.id);
  const selected = items.find((item) => item.id === active) || items[0];
  if (!selected) return null;
  return (
    <div className="tabs">
      <div className="tab-list" role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${baseId}-${item.id}-tab`}
            aria-controls={`${baseId}-${item.id}-panel`}
            aria-selected={selected.id === item.id}
            tabIndex={selected.id === item.id ? 0 : -1}
            onClick={() => setActive(item.id)}
            onKeyDown={(event) => {
              const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
              if (!offset && event.key !== "Home" && event.key !== "End") return;
              event.preventDefault();
              const nextIndex =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? items.length - 1
                    : (index + offset + items.length) % items.length;
              setActive(items[nextIndex].id);
              document.getElementById(`${baseId}-${items[nextIndex].id}-tab`)?.focus();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${baseId}-${item.id}-panel`}
          aria-labelledby={`${baseId}-${item.id}-tab`}
          hidden={selected.id !== item.id}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="accordion">
      <summary>
        {title}
        <span aria-hidden="true">+</span>
      </summary>
      <div>{children}</div>
    </details>
  );
}

/** Keep mounted and set open to false in onClose so the browser can restore focus. */
export function Modal({
  open,
  title,
  children,
  onClose,
  className = "",
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onClose: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={`ui-dialog ${className}`}
      aria-labelledby={id}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom
        )
          onClose();
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-heading">
          <h2 id={id}>{title}</h2>
          <Button variant="ghost" aria-label="Close dialog" onClick={onClose}>
            ×
          </Button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      {message && (
        <div className="toast">
          <p>{message}</p>
          <Button variant="ghost" aria-label="Dismiss notification" onClick={onDismiss}>
            ×
          </Button>
        </div>
      )}
    </div>
  );
}

export type Row = { name: string; role: string; status: "Active" | "Pending" | "Archived" };
/** Example people table. Names must be unique because they identify rows. */
export function DataTable({ rows, caption = "People" }: { rows: Row[]; caption?: string }) {
  const [query, setQuery] = useState("");
  const [ascending, setAscending] = useState(true);
  const visible = rows
    .filter((row) => `${row.name} ${row.role} ${row.status}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (ascending ? 1 : -1) * a.name.localeCompare(b.name));
  return (
    <div className="table-wrap">
      <TextField
        label="Filter people"
        name="people-filter"
        autoComplete="off"
        placeholder="Search name, role, or status…"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        type="search"
      />
      <div className="table-scroll">
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              <th scope="col" aria-sort={ascending ? "ascending" : "descending"}>
                <button type="button" onClick={() => setAscending(!ascending)}>
                  Name <span aria-hidden="true">{ascending ? "↑" : "↓"}</span>
                </button>
              </th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.name}>
                <td>
                  <strong>{row.name}</strong>
                </td>
                <td>{row.role}</td>
                <td>
                  <Badge
                    tone={
                      row.status === "Active"
                        ? "success"
                        : row.status === "Pending"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {row.status}
                  </Badge>
                </td>
              </tr>
            ))}
            {!visible.length && (
              <tr>
                <td colSpan={3}>
                  {query
                    ? "No matches. Try a different name, role, or status."
                    : "No people yet. Add rows to populate this table."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <small className="muted" aria-live="polite">
        {visible.length} of {rows.length} people
      </small>
    </div>
  );
}
