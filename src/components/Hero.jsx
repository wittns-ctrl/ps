import { profile } from '../data.js'
import SocialLinks from './SocialLinks.jsx'
import Logo from './Logo.jsx'
import Icon from './Icon.jsx'

export default function Hero({ onCopy }) {
  return (
    <section className="card">
      <div className="top">
        <a className="brand" href="#" aria-label={`${profile.name}, back to top`}>
          <Logo size={34} />
          <span>{profile.name}</span>
        </a>
        <div className="l">
          <span className="email">{profile.email}</span>
          <button className="pill" type="button" aria-label="Copy email address" onClick={onCopy}>Copy</button>
        </div>
        <div className="r"><SocialLinks /></div>
      </div>
      <div className="hero">
        <div className="avatar">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="96" height="96" fetchPriority="high" />
          <span className="tag"><i></i>{profile.name}</span>
        </div>
        <div className="role">{profile.role}</div>
        <h1>{profile.headline[0]}<em>{profile.headline[1]}</em></h1>
        <p className="sub">{profile.intro}</p>
        <div className="btns">
          <a className="btn" href="#work">View Projects <Icon name="arrow" /></a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </div>
      </div>
    </section>
  )
}
