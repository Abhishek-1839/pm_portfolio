import { projects } from "@/lib/content";
import { ProjectBody, ProjectIcon, ProjectMeta, ProjectMetric } from "./ProjectParts";
import { ProjectsExplorer, type ExplorerItem } from "./ProjectsExplorer";
import { Section } from "./Shared";

export function Projects() {
  // Rendered here on the server, so the Markdown parser and icons stay out of the client bundle.
  const items: ExplorerItem[] = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    category: project.category,
    summary: project.summary,
    featured: Boolean(project.featured),
    icon: <ProjectIcon project={project} />,
    meta: <ProjectMeta project={project} />,
    metric: <ProjectMetric metric={project.metric} />,
    body: <ProjectBody project={project} headingLevel={3} />,
  }));

  return (
    <Section id="projects" title="Product work" intro="The problem, the decisions and how success is measured.">
      <ProjectsExplorer items={items} />
    </Section>
  );
}
