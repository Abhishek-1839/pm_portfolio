export type Link = { label: string; url: string; icon?: string };
export type Image = { src: string; alt: string };

export type Ordered = { order?: number };

export type Highlight = { value: string; label: string };
export type Strength = Ordered & { title: string; text: string; icon?: string };

export type Profile = {
  name: string;
  title: string;
  eyebrow: string;
  statement: string;
  intro: string;
  email: string;
  photo?: Image | null;
  links: Link[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlights: Highlight[];
  strengths: Strength[];
};

/** A Markdown string, a list of Markdown bullets, or the name of a file in content/projects. */
export type Details = string | string[];

export type Project = Ordered & {
  slug: string;
  title: string;
  period: string;
  category: string;
  status?: string;
  summary: string;
  details: Details;
  metric?: { value: string; label: string };
  skills: string[];
  links: Link[];
  icon?: string;
  image?: Image | null;
  featured?: boolean;
  published?: boolean;
};

export type Experience = Ordered & {
  id: string;
  title: string;
  titleNote?: string;
  company: string;
  location?: string;
  period: string;
  summary: string;
  details: Details;
  skills: string[];
  links: Link[];
  icon?: string;
  image?: Image | null;
};

export type Skill = Ordered & { name: string; icon?: string };
export type SkillGroup = Ordered & { title: string; skills: Skill[] };

export type Credential = Ordered & {
  title: string;
  institution: string;
  period?: string;
  url?: string;
};

export type Portfolio = {
  site: { url: string; title: string; description: string; locale: string };
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skillGroups: SkillGroup[];
  education: Credential[];
  certifications: Credential[];
};
