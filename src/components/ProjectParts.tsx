import { toMarkdown } from "@/lib/content";
import type { Project } from "@/lib/types";
import { Icon } from "./Icon";
import { Markdown } from "./Markdown";
import { LinkRow, TagList } from "./Shared";

/** Everything about a project except its title; used by the dialog and the project page. */
export function ProjectBody({ project, headingLevel }: { project: Project; headingLevel: 2 | 3 }) {
  return (
    <>
      <p className="lede">{project.summary}</p>
      <ProjectMetric metric={project.metric} />
      <LinkRow links={project.links} />
      {project.image && (
        <img className="project-image" src={project.image.src} alt={project.image.alt} loading="lazy" />
      )}
      <Markdown headingLevel={headingLevel}>{toMarkdown(project.details)}</Markdown>
      <TagList items={project.skills} label="Skills used" />
    </>
  );
}

export function ProjectMetric({ metric }: { metric: Project["metric"] }) {
  if (!metric) return null;
  return (
    <p className="metric">
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
    </p>
  );
}

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="meta">
      {project.published === false && <span className="draft">Draft</span>}
      {[project.category, project.status, project.period].filter(Boolean).join(" · ")}
    </p>
  );
}

export function ProjectIcon({ project }: { project: Project }) {
  return (
    <span className="icon-badge">
      <Icon name={project.icon ?? "layers"} />
    </span>
  );
}
