import { experience, toMarkdown } from "@/lib/content";
import { Icon } from "./Icon";
import { Markdown } from "./Markdown";
import { LinkRow, Section, TagList } from "./Shared";

export function Experience() {
  return (
    <Section id="experience" title="Experience" intro="An engineering foundation, applied to product problems.">
      <ol className="timeline">
        {experience.map((entry, index) => (
          <li key={entry.id} data-reveal>
            <span className="icon-badge">
              <Icon name={entry.icon ?? "layers"} />
            </span>
            <article>
              <p className="meta">{[entry.period, entry.location].filter(Boolean).join(" · ")}</p>
              <h3>
                {entry.title} <span>· {entry.company}</span>
              </h3>
              {entry.titleNote && <p className="note">{entry.titleNote}</p>}
              <p>{entry.summary}</p>
              {entry.image && (
                <img className="project-image" src={entry.image.src} alt={entry.image.alt} loading="lazy" />
              )}
              <details open={index === 0}>
                <summary>
                  What I did<span className="sr-only"> at {entry.company}</span>
                </summary>
                <Markdown headingLevel={3}>{toMarkdown(entry.details)}</Markdown>
              </details>
              <TagList items={entry.skills} label="Skills used" />
              <LinkRow links={entry.links} />
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
