import Link from "next/link";
import { experience, profile, projects } from "@/lib/content";
import { Icon } from "./Icon";

export function Hero() {
  const flagships = projects.filter((project) => project.featured).slice(0, 3);
  const latest = experience[0];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="hero-id">
            {profile.photo && (
              <img className="portrait" src={profile.photo.src} alt={profile.photo.alt} width={800} height={1000} />
            )}
            <p className="eyebrow">{profile.eyebrow}</p>
          </div>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="statement">{profile.statement}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <Link className="button button-solid" href={profile.primaryCta.href}>
              {profile.primaryCta.label}
              <Icon name="arrowRight" />
            </Link>
            <Link className="button button-ghost" href={profile.secondaryCta.href}>
              {profile.secondaryCta.label}
            </Link>
          </div>
        </div>

        <aside className="snapshot" aria-label="At a glance">
          <h2>At a glance</h2>
          <ul className="strengths">
            {profile.strengths.map((strength) => (
              <li key={strength.title}>
                <span className="icon-badge">
                  <Icon name={strength.icon} />
                </span>
                <div>
                  <h3>{strength.title}</h3>
                  <p>{strength.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <dl>
            {latest && (
              <>
                <dt>Latest role</dt>
                <dd>
                  <a href="#experience">
                    {latest.title}, {latest.company.split(" (")[0]}
                  </a>
                </dd>
              </>
            )}
            {flagships.length > 0 && (
              <>
                <dt>Flagship projects</dt>
                {flagships.map((project) => (
                  <dd key={project.slug}>
                    <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
                  </dd>
                ))}
              </>
            )}
          </dl>
        </aside>
      </div>

      <div className="wrap">
        <ul className="highlights" aria-label="Selected results">
          {profile.highlights.map((highlight) => (
            <li key={highlight.label}>
              <strong>{highlight.value}</strong>
              <span>{highlight.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
