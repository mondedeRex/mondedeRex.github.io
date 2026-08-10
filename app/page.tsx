import { siteContent } from "./site-content";

const Arrow = () => <span aria-hidden="true">↗</span>;

function LinkList({ links }: { links: typeof siteContent.links }) {
  return (
    <div className="link-list" aria-label="Profile links">
      {links.map((link) => (
        <a key={link.label} href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>
          {link.label} <Arrow />
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  const { person, links, research, publications, projects, experience, news } = siteContent;

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Back to top">{person.shortName}</a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation">Menu</summary>
          <nav aria-label="Mobile navigation">
            <a href="#research">Research</a>
            <a href="#publications">Publications</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">{person.status}</p>
          <h1>{person.name}</h1>
          <p className="hero-role">{person.role} at <span>{person.institution}</span></p>
          <p className="hero-bio">{person.bio}</p>
          <LinkList links={links} />
        </div>
        <div className="portrait-wrap" aria-label="Profile photo placeholder">
          {person.profilePhoto ? (
            <img className="portrait" src={person.profilePhoto} alt={`Portrait of ${person.name}`} />
          ) : (
            <div className="portrait-placeholder">
              <span>{person.initials}</span>
              <small>ADD PHOTO</small>
            </div>
          )}
          <div className="availability"><i /> {person.availability}</div>
        </div>
      </section>

      <section className="intro-grid" aria-label="Current focus and updates">
        <div className="focus-card">
          <p className="section-kicker">Current focus</p>
          <p>{person.currentFocus}</p>
        </div>
        <div className="news-block">
          <p className="section-kicker">Latest updates</p>
          <ul>
            {news.map((item) => (
              <li key={`${item.date}-${item.text}`}><time>{item.date}</time><span>{item.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-section" id="research">
        <div className="section-heading">
          <p className="section-kicker">01 / Research</p>
          <h2>Questions I care about.</h2>
          <p>{research.intro}</p>
        </div>
        <div className="research-grid">
          {research.areas.map((area, index) => (
            <article key={area.title} className="research-card">
              <span className="card-index">0{index + 1}</span>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <div className="tags">{area.keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="publications">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">02 / Publications</p>
            <h2>Selected papers.</h2>
          </div>
          <a className="text-link" href={person.googleScholar} target="_blank" rel="noreferrer">Google Scholar <Arrow /></a>
        </div>
        <div className="publication-list">
          {publications.map((paper) => (
            <article className="publication" key={paper.title}>
              <div className="pub-year">{paper.year}</div>
              <div className="pub-main">
                <p className="pub-venue">{paper.venue} {paper.status && <span>{paper.status}</span>}</p>
                <h3>{paper.title}</h3>
                <p className="authors">{paper.authors}</p>
                <div className="pub-links">
                  {paper.links.map((link) => <a key={link.label} href={link.href}>{link.label} <Arrow /></a>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">03 / Projects</p>
          <h2>Research, built.</h2>
          <p>Selected systems, experiments, and open-source work.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual visual-${index + 1}`} aria-hidden="true"><span>{project.monogram}</span></div>
              <div className="project-body">
                <div className="project-topline"><p>{project.type}</p><span>{project.year}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="text-link" href={project.href}>View project <Arrow /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section" id="experience">
        <div className="section-heading">
          <p className="section-kicker">04 / Experience</p>
          <h2>Where I’ve learned.</h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.organization}-${item.period}`}>
              <div className="timeline-period">{item.period}</div>
              <div>
                <p className="timeline-type">{item.type}</p>
                <h3>{item.role}</h3>
                <p className="timeline-org">{item.organization} · {item.location}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-kicker">05 / Contact</p>
        <h2>Let’s explore a hard problem together.</h2>
        <p>I’m always happy to discuss research ideas, potential collaborations, and open-source projects.</p>
        <a className="contact-button" href={`mailto:${person.email}`}>Email me <span aria-hidden="true">→</span></a>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} {person.name}</p>
        <p>Built with curiosity. Hosted on GitHub Pages.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
