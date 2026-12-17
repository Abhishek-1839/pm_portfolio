"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

export type ExplorerItem = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  featured: boolean;
  icon: ReactNode;
  meta: ReactNode;
  metric: ReactNode;
  body: ReactNode;
};

const ALL = "All";

/**
 * Category tabs over a tile grid. Each tile is a real link to the project page,
 * upgraded to open a dialog when JavaScript is available.
 */
export function ProjectsExplorer({ items }: { items: ExplorerItem[] }) {
  const [category, setCategory] = useState(ALL);
  const [selected, setSelected] = useState<ExplorerItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const categories = [ALL, ...new Set(items.map((item) => item.category))];
  const hasTabs = categories.length > 2;
  const visible = category === ALL ? items : items.filter((item) => item.category === category);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);

  function open(event: MouseEvent<HTMLAnchorElement>, item: ExplorerItem) {
    // Leave "open in new tab" and similar to the browser.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    trigger.current = event.currentTarget;
    setSelected(item);
  }

  function close() {
    dialog.current?.close();
  }

  // Runs for the close button, the backdrop and the Escape key alike.
  function handleClose() {
    setSelected(null);
    trigger.current?.focus();
  }

  function handleTabKey(event: KeyboardEvent, index: number) {
    const last = categories.length - 1;
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setCategory(categories[next]);
    tabs.current[next]?.focus();
  }

  return (
    <>
      {hasTabs && (
        <div className="tabs" role="tablist" aria-label="Filter projects by type">
          {categories.map((name, index) => (
            <button
              key={name}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`tab-${index}`}
              aria-selected={name === category}
              aria-controls="project-panel"
              tabIndex={name === category ? 0 : -1}
              onClick={() => setCategory(name)}
              onKeyDown={(event) => handleTabKey(event, index)}
            >
              {name}
              <span>{name === ALL ? items.length : items.filter((item) => item.category === name).length}</span>
            </button>
          ))}
        </div>
      )}

      <div
        id="project-panel"
        role={hasTabs ? "tabpanel" : undefined}
        aria-labelledby={hasTabs ? `tab-${categories.indexOf(category)}` : undefined}
      >
        <ul className="tiles" key={category}>
          {visible.map((item) => (
            <li key={item.slug} className={item.featured ? "tile tile-featured" : "tile"} data-reveal>
              <article>
                {item.icon}
                {item.meta}
                <h3>
                  <a href={`/projects/${item.slug}/`} aria-haspopup="dialog" onClick={(event) => open(event, item)}>
                    {item.title}
                  </a>
                </h3>
                <p>{item.summary}</p>
                {item.metric}
                <span className="tile-more" aria-hidden="true">
                  View details →
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        className="dialog"
        aria-labelledby="dialog-title"
        onClose={handleClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        {selected && (
          <div className="dialog-inner">
            <div className="dialog-bar">
              <a href={`/projects/${selected.slug}/`}>Open as page</a>
              <button type="button" className="button button-ghost" onClick={close} autoFocus>
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>
            {selected.meta}
            <h2 id="dialog-title">{selected.title}</h2>
            {selected.body}
          </div>
        )}
      </dialog>
    </>
  );
}
