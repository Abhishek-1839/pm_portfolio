import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { Projects } from "@/components/Projects";
import { Education, Skills } from "@/components/Skills";
import { certifications, education, profile, site, skillGroups } from "@/lib/content";

export default function HomePage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: site.description,
    url: `${site.url}/`,
    email: `mailto:${profile.email}`,
    ...(profile.photo && { image: `${site.url}${profile.photo.src}` }),
    sameAs: profile.links.map((link) => link.url),
    alumniOf: education.map((item) => ({ "@type": "CollegeOrUniversity", name: item.institution })),
    hasCredential: certifications.map((item) => ({
      "@type": "EducationalOccupationalCredential",
      name: item.title,
      ...(item.url && { url: item.url }),
    })),
    knowsAbout: skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
  };

  return (
    <>
      <JsonLd data={person} />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
