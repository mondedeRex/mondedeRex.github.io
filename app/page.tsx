import { Fragment } from "react";
import Citation from "./citation";
import { bibtex, papers, person } from "./site-content";

function Arrow() {
  return <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 13 13 3M4 3h9v9" />
  </svg>;
}

function PaperArt({ id }: { id: string }) {
  return (
    <svg className="illustration" viewBox="0 0 224 152" aria-hidden="true" fill="none">
      {id === "pricing" ? (
        <>
          <rect width="224" height="152" fill="#e5eee7" />
          <path d="M32 26V125H197 M32 92H197 M32 59H197 M86 26V125 M140 26V125 M194 26V125" stroke="#a7c0b5" strokeDasharray="2 4"/>
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} d={`M30 119 C${98 + i * 6} 119 ${48 + i * 5} 33 194 33`} stroke="#0c5946" strokeWidth="1.15" />
          ))}
          <path d="M130 125V64H32" stroke="#d95126" strokeDasharray="3 3" />
          <circle cx="130" cy="64" r="6" fill="#df5229" stroke="#faf9f4" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect width="224" height="152" fill="#f6e9db" />
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} d={`M26 ${40+i*6} H60 C93 ${40+i*6} 89 ${22+i*9} 113 ${22+i*9} S144 ${40+i*6} 166 ${40+i*6} H198`}
              stroke={i >= 5 && i <= 7 ? "#d95126" : "#0c5946"} strokeWidth={i >= 5 && i <= 7 ? 2.5 : 1.3} />
          ))}
          <circle cx="113" cy="76" r="6" fill="#df5229" stroke="#faf9f4" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}

function Paper({ paper }: { paper: (typeof papers)[number] }) {
  const url = `https://arxiv.org/abs/${paper.arxiv}`;
  return (
    <article id={paper.id} aria-labelledby={paper.key}>
      <PaperArt id={paper.id} />
      <div className="paper-content">
        <p className="venue">{paper.venue}</p>
        <h3 id={paper.key}><a href={url}>{paper.title}</a></h3>
        <p className="authors">
          {paper.authors.map((author, index) => (
            <Fragment key={author}>
              {index > 0 && ", "}
              <span>{author === person.name ? <strong>{author}</strong> : author}
                {paper.equal.includes(author) && <sup>*</sup>}
              </span>
            </Fragment>
          ))}
        </p>
        <p className="abstract">{paper.summary}</p>
        <div className="resources">
          <a href={url}>arXiv <Arrow /></a>
          <a href={`https://arxiv.org/pdf/${paper.arxiv}`}>PDF <Arrow /></a>
          <Citation entry={bibtex(paper)} />
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="page" id="top">
      <a className="skip" href="#publications">Skip to papers</a>
      <header>
        <a className="brand" href="#top" aria-label="Yuhan Fu, home"><span aria-hidden="true" />Yuhan Fu</a>
        <nav aria-label="Main">
          <a href="#research">About</a>
          <a href="#publications">Papers</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main>
        <section id="research" aria-labelledby="name">
          <div className="intro">
            <p className="affiliation">{person.institution}</p>
            <h1 id="name">{person.name} <span lang="zh-Hans">{person.chineseName}</span></h1>
            <p className="interests">{person.interests}</p>
            <p>{person.bio}</p>
            <p>{person.focus}</p>
            <div className="links">
              <a href={`mailto:${person.email}`}>
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5" fill="none">
                  <rect x="1.5" y="3.5" width="17" height="13" rx="2"/><path d="m2 5 8 6 8-6"/>
                </svg>
                Email
              </a>
              <a href={person.github}>GitHub <Arrow /></a>
            </div>
          </div>
          <div className="orbits" aria-hidden="true" />
        </section>
        <section id="publications" aria-labelledby="paper-title">
          <div className="heading">
            <h2 id="paper-title">Selected papers</h2>
            <p><span>*</span> Equal contribution</p>
          </div>
          {papers.map(paper => <Paper key={paper.id} paper={paper} />)}
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Contact</h2>
          <div>
            <p>I’m happy to discuss research ideas and collaborations.</p>
            <a href={`mailto:${person.email}`}>{person.email} <Arrow /></a>
          </div>
        </section>
      </main>
      <footer>
        <span>© {new Date().getFullYear()} {person.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
