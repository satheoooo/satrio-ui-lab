import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";

export type Variant = "primary" | "secondary" | "ghost" | "danger";
export function Button({ variant = "primary", busy = false, children, className = "", disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; busy?: boolean }) {
  return <button {...props} disabled={disabled || busy} aria-busy={busy || undefined} className={`ui-button ${variant} ${className}`}>{busy && <span className="spinner" aria-hidden="true"/>}{children}</button>;
}
export function TextField({ label, hint, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const generated = useId(); const inputId = id || generated;
  return <div className="field"><label htmlFor={inputId}>{label}</label><input {...props} id={inputId} aria-invalid={!!error} aria-describedby={error || hint ? inputId + "-help" : undefined}/>{(error || hint) && <small id={inputId + "-help"} className={error ? "error" : "muted"}>{error || hint}</small>}</div>;
}
export function Select({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return <div className="field"><label htmlFor={id}>{label}</label><select id={id} value={value} onChange={e => onChange(e.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></div>;
}
export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <label className="switch-row"><span>{label}</span><input type="checkbox" role="switch" checked={checked} onChange={e => onChange(e.target.checked)}/><span className="switch-track" aria-hidden="true"><span/></span></label>;
}
export function Badge({ tone = "neutral", children }: { tone?: "neutral" | "success" | "warning" | "info"; children: ReactNode }) {
  return <span className={`badge ${tone}`}><span className="status-dot" aria-hidden="true"/>{children}</span>;
}
export function Modal({ open, title, children, onClose }: { open: boolean; title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null); const id = useId();
  useEffect(() => { const dialog = ref.current; if (!dialog) return; if (open && !dialog.open) dialog.showModal(); if (!open && dialog.open) dialog.close(); }, [open]);
  return <dialog ref={ref} aria-labelledby={id} onCancel={onClose} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}><div className="dialog-inner"><div className="flex items-center justify-between gap-4"><h2 id={id}>{title}</h2><Button variant="ghost" aria-label="Close dialog" onClick={onClose}>×</Button></div>{children}</div></dialog>;
}
export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  return <div className="toast-region" aria-live="polite" aria-atomic="true">{message && <div className="toast"><span className="toast-icon" aria-hidden="true">✓</span><div><strong>Success</strong><p>{message}</p></div><Button variant="ghost" aria-label="Dismiss notification" onClick={onDismiss}>×</Button></div>}</div>;
}
export type Row = { name: string; role: string; status: "Active" | "Pending" | "Archived" };
export function DataTable({ rows }: { rows: Row[] }) {
  const [query, setQuery] = useState(""); const [ascending, setAscending] = useState(true);
  const visible = rows.filter(r => `${r.name} ${r.role} ${r.status}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => (ascending ? 1 : -1) * a.name.localeCompare(b.name));
  return <div className="table-wrap"><TextField label="Filter people" placeholder="Search by name, role, or status" value={query} onChange={e=>setQuery(e.target.value)} type="search"/><div className="table-scroll"><table><thead><tr><th scope="col" aria-sort={ascending ? "ascending" : "descending"}><button onClick={()=>setAscending(!ascending)}>Name {ascending ? "↑" : "↓"}</button></th><th scope="col">Role</th><th scope="col">Status</th></tr></thead><tbody>{visible.map(row=><tr key={row.name}><td><strong>{row.name}</strong></td><td>{row.role}</td><td><Badge tone={row.status === "Active" ? "success" : row.status === "Pending" ? "warning" : "neutral"}>{row.status}</Badge></td></tr>)}{!visible.length && <tr><td colSpan={3}>No matching people.</td></tr>}</tbody></table></div><small className="muted" aria-live="polite">{visible.length} of {rows.length} people</small></div>;
}
