import type { ReactNode } from "react";
import type { Link } from "@/lib/types";
import { Icon } from "./Icon";

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="section-head" data-reveal>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  if (!items.length) return null;
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Links with an empty url are skipped, so placeholders in the data file stay hidden. */
export function LinkRow({ links }: { links: Link[] }) {
  const ready = links.filter((link) => link.url);
  if (!ready.length) return null;
  return (
    <ul className="link-row">
      {ready.map((link) => (
        <li key={link.url}>
          <a className="button button-ghost" href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
            <Icon name="arrowUpRight" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
