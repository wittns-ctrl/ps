import { profile } from '../data.js'
import SocialLinks from './SocialLinks.jsx'

export default function Hero({ onCopy }) {
  return (
    <section className="card">
      <div className="top">
        <div className="l">
          {profile.email}{' '}
          <button className="pill" type="button" aria-label="Copy email address" onClick={onCopy}>Copy</button>
        </div>
        <div className="r"><SocialLinks /></div>
      </div>
      <div className="hero">
        <div className="avatar">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="96" height="96" />
          <span className="tag"><i></i>{profile.name}</span>
        </div>
        <div className="role">{profile.role}</div>
        <h1>{profile.headline[0]}<em>{profile.headline[1]}</em></h1>
        <p className="sub">{profile.intro}</p>
        <div className="btns">
          <a className="btn" href="#work">View Projects ↗</a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  )
}
