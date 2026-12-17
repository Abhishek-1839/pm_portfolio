import { profile } from "@/lib/content";
import { Icon } from "./Icon";

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap" data-reveal>
        <h2 id="contact-title">Hiring for a product role?</h2>
        <p>I would be glad to talk through a case study, or how I would approach a problem your team has now.</p>
        <ul className="actions">
          <li>
            <a className="button button-solid" href={`mailto:${profile.email}`}>
              <Icon name="mail" />
              {profile.email}
            </a>
          </li>
          {profile.links.map((link) => (
            <li key={link.url}>
              <a className="button button-ghost" href={link.url} target="_blank" rel="noopener noreferrer me">
                <Icon name={link.icon} />
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
