import { certifications, education, skillGroups } from "@/lib/content";
import type { Credential } from "@/lib/types";
import { Icon } from "./Icon";
import { Section } from "./Shared";

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="card-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="card" data-reveal>
            <h3>{group.title}</h3>
            <ul className="pills">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <Icon name={skill.icon} />
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function CredentialCard({ title, items }: { title: string; items: Credential[] }) {
  return (
    <div className="card" data-reveal>
      <h3>{title}</h3>
      <ul className="credentials">
        {items.map((item) => (
          <li key={item.title}>
            <h4>{item.title}</h4>
            <p>{[item.institution, item.period].filter(Boolean).join(" · ")}</p>
            {item.url && (
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                View certificate<span className="sr-only"> for {item.title} (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education and certification">
      <div className="card-grid">
        <CredentialCard title="Certification" items={certifications} />
        <CredentialCard title="Education" items={education} />
      </div>
    </Section>
  );
}
