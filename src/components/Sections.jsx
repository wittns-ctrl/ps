import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { stack, services, about, facts, projects, skills, education } from '../data.js'

const Eyebrow = ({ children }) => <div className="eyebrow"><span className="pill">{children}</span></div>

export function Stack() {
  return (
    <Reveal className="card alt strip">
      {stack.map(([abbr, name]) => <span key={name}><b>{abbr}</b>{name}</span>)}
    </Reveal>
  )
}

export function Services() {
  return (
    <Reveal className="card sec">
      <h2>Building complete web products <span>for teams, founders and ideas, front end to back end.</span></h2>
      <Eyebrow>Services</Eyebrow>
      <div className="grid4">
        {services.map(s => (
          <div className="svc" key={s.title}>
            <Icon name={s.icon} />
            <h3>{s.title}{s.note && <> <small style={{ color: 'var(--muted)', fontWeight: 500 }}>{s.note}</small></>}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export function About() {
  return (
    <Reveal className="card alt sec">
      <div className="about">
        <h2>About me</h2>
        <div>
          {about.map((p, i) => <p key={i}>{p}</p>)}
          <div className="facts">{facts.map(f => <span className="pill" key={f.text}><Icon name={f.icon} />{f.text}</span>)}</div>
        </div>
      </div>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Reveal className="card sec" id="work">
      <h2>Selected work <span>from APIs to full products.</span></h2>
      <Eyebrow>Projects</Eyebrow>
      <div className="projects">
        {projects.map(p => (
          <article className="proj" key={p.name}>
            <a className={`thumb${p.image ? ' has-img' : ''}`} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name} (live site)`}>
              {p.image
                ? <img src={p.image} alt={`${p.name} homepage`} loading="lazy" decoding="async" width="1900" height="972" />
                : new URL(p.url).hostname.replace(/^www\./, '')}
            </a>
            <h3>{p.name} <a href={p.url} target="_blank" rel="noopener noreferrer">Live <Icon name="arrow" /></a></h3>
            <p>{p.text}</p>
            <div className="stack">{p.tech.map(t => <span key={t}>{t}</span>)}</div>
          </article>
        ))}
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
    <Reveal className="card alt sec">
      <h2>Tools I work with</h2>
      <Eyebrow>Skills</Eyebrow>
      <div className="skills">
        {skills.map(g => (
          <div key={g.group}><h4>{g.group}</h4><ul>{g.items.map(i => <li key={i}>{i}</li>)}</ul></div>
        ))}
      </div>
    </Reveal>
  )
}

export function Education() {
  return (
    <Reveal className="card sec">
      <h2>Education</h2>
      <Eyebrow>Journey</Eyebrow>
      <div className="tl">
        {education.map(e => (
          <div className="row" key={e.title}>
            <div className="when">{e.when}</div>
            <div><h3>{e.title}</h3><p>{e.text}</p></div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
