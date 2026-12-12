import { SITE_DATA } from "../data/portfolio";

export function HackathonSection() {
  const { organization, event, date, role, award, highlights } = SITE_DATA.hackathon;

  return (
    <section id="experience" className="editorial-section editorial-alt">
      <div className="container">
        <div className="section-head">
          <h2>Hackathon achievement</h2>
        </div>

        <article className="hackathon-panel">
          <div className="hackathon-meta">
            <div>
              <p className="hackathon-org">{organization} · {date}</p>
              <h3 className="hackathon-title">{event}</h3>
              <p className="hackathon-role">{role}</p>
            </div>
            <span className="hackathon-award">{award}</span>
          </div>

          <ul className="hackathon-list">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export function AboutSection() {
  const { headline, paragraphs, education, certifications } = SITE_DATA.about;

  return (
    <section id="about" className="editorial-section">
      <div className="container about-layout">
        <div className="about-story">
          <h2>{headline}</h2>
          <div className="about-paragraphs">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="about-sidebar">
          <div className="credential-block">
            <h3>Education</h3>
            <p className="cred-inst">{education.institution}</p>
            <p className="cred-deg">{education.degree}</p>
            <p className="cred-meta">
              {education.period} · {education.cgpa}
            </p>
          </div>

          <div className="credential-block">
            <h3>Certifications</h3>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { email, location, resumeUrl, links } = SITE_DATA.person;

  return (
    <section id="contact" className="editorial-section editorial-alt">
      <div className="container contact-layout">
        <div>
          <h2>Let&apos;s work together</h2>
          <p className="section-lead">
            Open to backend engineering conversations, collaborative projects, and software engineering opportunities.
          </p>
          <dl className="contact-meta">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${email}`}>{email}</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{location}</dd>
            </div>
          </dl>
        </div>

        <div className="contact-buttons">
          <a className="btn btn-ink" href={`mailto:${email}`}>
            Send an email
          </a>
          <a
            className="btn btn-paper"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume PDF
          </a>
          <a
            className="btn btn-paper"
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          {links.linkedin ? (
            <a
              className="btn btn-paper"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const { name, location, email, links } = SITE_DATA.person;

  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          <p className="footer-name">{name}</p>
          <p className="footer-sub">Software Engineer · {location}</p>
        </div>

        <div className="footer-nav">
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {links.linkedin ? (
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          ) : null}
          <a href={`mailto:${email}`}>Email</a>
        </div>

        <p className="footer-copy">&copy; {year} {name}</p>
      </div>
    </footer>
  );
}
