import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { stack, services, about, facts, projects, skills, education } from '../data.js'

export function Stack() {
  return (
    <Reveal as="ul" className="card strip" aria-label="Main technologies">
      {stack.map(name => <li key={name}>{name}</li>)}
    </Reveal>
  )
}

export function Projects() {
  return (
    <Reveal className="card sec" id="work">
      <h2>Selected work</h2>
      <div className="projects">
        {projects.map(p => (
          <article className="proj" key={p.name}>
            <a className={`thumb${p.image ? ' has-img' : ''}`} href={p.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true">
              {p.image
                ? <img src={p.image} alt="" loading="lazy" decoding="async" width="1000" height="513" />
                : new URL(p.url).hostname.replace(/^www\./, '')}
            </a>
            <div className="proj-head">
              <div>
                <h3>{p.name}</h3>
                <p className="kind">{p.kind}</p>
              </div>
              <a className="visit" href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>Visit <Icon name="arrow" /></a>
            </div>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
    </Reveal>
  )
}

export function Services() {
  return (
    <Reveal className="card sec" id="services">
      <h2>What I can build for you</h2>
      <div className="services">
        {services.map(s => (
          <div className="svc" key={s.title}>
            <Icon name={s.icon} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
    <Reveal className="card sec" id="skills">
      <h2>Technical skills</h2>
      <dl className="skills">
        {skills.map(g => (
          <div key={g.group}>
            <dt>{g.group}</dt>
            <dd>
              <ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul>
              {g.learning && <p>Currently learning: {g.learning.join(', ')}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  )
}

export function About() {
  return (
    <Reveal className="card sec split" id="about">
      <h2>About me</h2>
      <div>
        {about.map((p, i) => <p className="lead" key={i}>{p}</p>)}
        <dl className="facts">
          {facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}
        </dl>
      </div>
    </Reveal>
  )
}

export function Education() {
  return (
    <Reveal className="card sec split">
      <h2>Education</h2>
      <div>
        {education.map(e => (
          <div className="edu" key={e.title}>
            <h3>{e.title}</h3>
            <p className="when">{e.when}</p>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
