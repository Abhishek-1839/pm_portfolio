import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectBody, ProjectIcon, ProjectMeta } from "@/components/ProjectParts";
import { profile, projects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} | ${profile.name}`,
    description: project.summary,
    path: `/projects/${project.slug}/`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;

  return (
    <article className="project-page wrap">
      <Link href="/#projects">← All projects</Link>
      <header>
        <ProjectIcon project={project} />
        <ProjectMeta project={project} />
        <h1>{project.title}</h1>
      </header>
      <ProjectBody project={project} headingLevel={2} />
      {next && (
        <nav className="next-project" aria-label="More projects">
          <span>Next project</span>
          <Link href={`/projects/${next.slug}/`}>{next.title} →</Link>
        </nav>
      )}
    </article>
  );
}
