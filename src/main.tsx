import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, Modal, Toast } from "./components";
import { demos, ComponentNotes, componentEntries, type ComponentId } from "./examples";
import { snippets } from "./snippets";
import { foundations, ColorPage, FoundationPage } from "./foundations";
import { colorTokens, primitiveCss } from "./tokens";
import themeCss from "./theme.css?raw";
import "./styles.css";

// Preserve links shared before the gallery moved to separate catalog pages.
const legacyRoutes: Record<string, string> = {
  overview: "/foundations/colors",
  foundation: "/foundations/colors",
  ...Object.fromEntries(componentEntries.map((entry) => [entry.id, `/components/${entry.id}`])),
};

function readRoute() {
  const hash = window.location.hash.slice(1);
  return Object.hasOwn(legacyRoutes, hash) ? legacyRoutes[hash] : hash || "/foundations/colors";
}

function download(filename: string, contents: string, type: string) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function ComponentPage({
  id,
  isUsage,
  copy,
}: {
  id: ComponentId;
  isUsage: boolean;
  copy: (value: string, label: string) => void;
}) {
  const Demo = demos[id];
  return (
    <>
      <div className="content-toolbar">
        <div className="view-links" role="navigation" aria-label="Component view">
          <a href={`#/components/${id}`} aria-current={!isUsage ? "page" : undefined}>
            Preview
          </a>
          <a href={`#/components/${id}?view=usage`} aria-current={isUsage ? "page" : undefined}>
            Code
          </a>
        </div>
        <span className="toolbar-hint">
          {isUsage ? "Copy into your React project" : "Live, interactive examples"}
        </span>
      </div>
      {isUsage ? (
        <div className="code-block">
          <div className="code-heading">
            <span>React / TypeScript</span>
            <Button variant="secondary" size="sm" onClick={() => copy(snippets[id], "example code")}>
              Copy code
            </Button>
          </div>
          <pre>
            <code>{snippets[id]}</code>
          </pre>
        </div>
      ) : (
        <div className="preview-surface">
          <Demo />
        </div>
      )}
      <ComponentNotes id={id} />
      {isUsage && (
        <div className="guidance">
          <h2>Using this example</h2>
          <p>
            Place the example next to <code>components.tsx</code>. Import the exported token CSS and{" "}
            <code>components.css</code> once in your app.
          </p>
          <a href="https://github.com/satheoooo/satrio-ui-lab#reuse-in-another-project">
            Setup instructions
          </a>
        </div>
      )}
    </>
  );
}

function App() {
  const [route, setRoute] = useState(readRoute);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("satrio-ui-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [search, setSearch] = useState("");
  const [navOpen, setNavOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [copyFailure, setCopyFailure] = useState("");
  const mainRef = useRef<HTMLElement>(null);

  const [path, query = ""] = route.split("?");
  const params = new URLSearchParams(query);
  const [, category, id] = path.split("/");
  const isFoundation = category === "foundations";
  const component =
    category === "components" ? componentEntries.find((item) => item.id === id) : undefined;
  const entry = isFoundation ? foundations.find((item) => item.id === id) : component;
  const isUsage = params.get("view") === "usage";
  const term = search.trim().toLowerCase();
  const groups = [
    { title: "Foundations", entries: foundations },
    { title: "Components", entries: componentEntries },
  ].map(({ title, entries }) => ({
    title,
    group: title.toLowerCase(),
    items: entries.filter((item) =>
      `${item.id} ${item.title} ${item.description}`.toLowerCase().includes(term),
    ),
  }));

  useEffect(() => {
    function changed() {
      setRoute(readRoute());
      setNavOpen(false);
      setMessage("");
      setCopyFailure("");
      window.scrollTo(0, 0);
      requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }));
    }
    window.addEventListener("hashchange", changed);
    return () => window.removeEventListener("hashchange", changed);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#FFFFFF" : "#0F172A");
    try {
      localStorage.setItem("satrio-ui-theme", theme);
    } catch {
      /* Theme still works when browser storage is unavailable. */
    }
  }, [theme]);
  useEffect(() => {
    document.title = `${entry?.title || "Page not found"} · Satrio UI Lab`;
  }, [entry]);
  useEffect(() => {
    const media = matchMedia("(min-width: 901px)");
    const close = () => {
      if (media.matches) setNavOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);

  async function copy(value: string, label = value) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(`Copied ${label}`);
    } catch {
      setCopyFailure(value);
    }
  }

  function navigation(mobile: boolean) {
    return (
      <>
        <div className="nav-search">
          <label className="sr-only" htmlFor={mobile ? "mobile-search" : "nav-search"}>
            Search the library
          </label>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            aria-hidden="true"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="M15 15l6 6" />
          </svg>
          <input
            type="search"
            id={mobile ? "mobile-search" : "nav-search"}
            name="catalog-search"
            autoComplete="off"
            placeholder="Search the library…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <nav aria-label={mobile ? "Mobile library" : "Library"}>
          {groups.map(({ title, group, items }) => (
            <div className="nav-group" key={group}>
              <h2>
                {title}
                <span>{items.length}</span>
              </h2>
              {items.map((item) => (
                <a
                  key={item.id}
                  href={`#/${group}/${item.id}`}
                  aria-current={path === `/${group}/${item.id}` ? "page" : undefined}
                  onClick={() => {
                    setNavOpen(false);
                    if (path === `/${group}/${item.id}`) mainRef.current?.focus();
                  }}
                >
                  <span>{item.title}</span>
                </a>
              ))}
            </div>
          ))}
          {groups.every(({ items }) => !items.length) && (
            <div className="nav-empty" role="status">
              <p>No matches for “{search}”.</p>
              <Button variant="ghost" onClick={() => setSearch("")}>
                Clear search
              </Button>
            </div>
          )}
        </nav>
      </>
    );
  }

  return (
    <>
      <style>{primitiveCss}</style>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <div className="app-shell">
        <aside className="sidebar">
          <a href="#/foundations/colors" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>
              <strong>
                Satrio <span>UI Lab</span>
              </strong>
            </span>
          </a>
          {navigation(false)}
          <div className="sidebar-foot">
            <a href="https://github.com/satheoooo/satrio-ui-lab">
              View source <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>
        <div className="main-shell">
          <header className="topbar">
            <div className="breadcrumbs">
              <Button
                className="mobile-nav"
                variant="ghost"

                aria-label="Satrio UI Lab, open navigation"
                aria-expanded={navOpen}
                onClick={() => setNavOpen(true)}
              >
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M1 4h18M1 10h18M1 16h18" />
                </svg>{" "}
                Satrio UI Lab
              </Button>
              <span className="breadcrumb-root">Design system</span>
              <span className="breadcrumb-divider">/</span>
              <span>{isFoundation ? "Foundations" : "Components"}</span>
              <span className="breadcrumb-divider">/</span>
              <strong>{entry?.title || "Not found"}</strong>
            </div>
            <div className="header-actions">
              <Button
                variant="ghost"
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  fill="none"
                >
                  {theme === "light" ? (
                    <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
                  ) : (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2" />
                    </>
                  )}
                </svg>
                <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>
              </Button>
              <Button onClick={() => setExportOpen(true)}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6" />
                </svg>
                Export tokens
              </Button>
            </div>
          </header>
          <main id="main-content" ref={mainRef} tabIndex={-1}>
            {entry ? (
              <>
                <div className="page-heading">
                  <div>
                    <h1>{entry.title}</h1>
                    <p>{entry.description}</p>
                  </div>
                </div>
                {component ? (
                  <ComponentPage id={component.id} isUsage={isUsage} copy={copy} />
                ) : entry.id === "colors" ? (
                  <ColorPage semantic={params.get("view") === "semantic"} onCopy={copy} />
                ) : (
                  <FoundationPage key={id} id={id} />
                )}
              </>
            ) : (
              <div className="page-heading">
                <div>
                  <h1>Page not found</h1>
                  <p>This item is not part of the library.</p>
                  <a className="inline-link" href="#/foundations/colors">
                    Back to Colors
                  </a>
                </div>
              </div>
            )}
            <footer>
              <span>Satrio UI Lab</span>

              <a href="https://github.com/satheoooo/satrio-ui-lab">
                Source <span aria-hidden="true">↗</span>
              </a>
            </footer>
          </main>
        </div>
      </div>
      <Modal
        className="navigation-dialog"
        open={navOpen}
        title="Library navigation"
        onClose={() => {
          setNavOpen(false);
        }}
      >
        {navigation(true)}
      </Modal>
      <Modal open={exportOpen} title="Export design tokens" onClose={() => setExportOpen(false)}>
        <p className="muted">
          Use the same palette in your next project. Both files are generated from the colors shown in
          this lab.
        </p>
        <div className="export-options">
          <div>
            <h3>CSS custom properties</h3>
            <p>88 colors, semantic aliases, light and dark themes, spacing, radius, and motion.</p>
            <Button
              onClick={() => download("satrio-tokens.css", `${primitiveCss}\n\n${themeCss}`, "text/css")}
            >
              Download CSS
            </Button>
          </div>
          <div>
            <h3>Color tokens · JSON</h3>
            <p>
              88 primitive colors in DTCG format for compatible design-token tools. No semantic aliases.
            </p>
            <Button
              variant="secondary"
              onClick={() =>
                download(
                  "satrio-colors.tokens.json",
                  JSON.stringify({ color: colorTokens }, null, 2),
                  "application/json",
                )
              }
            >
              Download JSON
            </Button>
          </div>
        </div>
      </Modal>
      <Modal open={!!copyFailure} title="Copy this value" onClose={() => setCopyFailure("")}>
        <p>Your browser did not allow clipboard access. Select the value and copy it manually.</p>
        <pre className="manual-copy">{copyFailure}</pre>
      </Modal>
      <Toast message={message} onDismiss={() => setMessage("")} />
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
