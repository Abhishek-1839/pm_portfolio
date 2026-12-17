// Server-only: reads the data file and Markdown at build time.
import fs from "node:fs";
import path from "node:path";
import data from "@/data/portfolio.json";
import type { Details, Ordered, Portfolio, Project } from "./types";

const portfolio = data as Portfolio;

/** Ascending by `order`; items without one go last, keeping their file order. */
export function byOrder<T extends Ordered>(items: T[]): T[] {
  const rank = (item: T) => (typeof item.order === "number" ? item.order : Number.MAX_SAFE_INTEGER);
  return [...items].sort((a, b) => rank(a) - rank(b));
}

/** Drafts ("published": false) show in `npm run dev` only, never in a production build. */
const showDrafts = process.env.NODE_ENV === "development";

const configuredUrl = portfolio.site.url;
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  ...portfolio.site,
  // SITE_URL wins. Otherwise, while the placeholder is still in place, use Vercel's domain.
  url: (
    process.env.SITE_URL ||
    (configuredUrl.includes("your-domain") && vercelHost ? `https://${vercelHost}` : configuredUrl)
  ).replace(/\/$/, ""),
};

export const profile = {
  ...portfolio.profile,
  strengths: byOrder(portfolio.profile.strengths),
};

export const projects: Project[] = byOrder(portfolio.projects).filter(
  (project) => showDrafts || project.published !== false,
);

export const experience = byOrder(portfolio.experience);

export const skillGroups = byOrder(portfolio.skillGroups).map((group) => ({
  ...group,
  skills: byOrder(group.skills),
}));

export const education = byOrder(portfolio.education);
export const certifications = byOrder(portfolio.certifications);

/** Turns a `details` value into one Markdown string. */
export function toMarkdown(details: Details): string {
  if (Array.isArray(details)) return details.map((item) => `- ${item}`).join("\n");
  if (!details.trim().endsWith(".md")) return details;

  const file = path.join(process.cwd(), "content", "projects", path.basename(details.trim()));
  if (!fs.existsSync(file)) {
    throw new Error(`Markdown file not found: ${file} (referenced in src/data/portfolio.json)`);
  }
  return fs.readFileSync(file, "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
}
