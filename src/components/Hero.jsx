import { profile } from '../data.js'
import SocialLinks from './SocialLinks.jsx'
import Icon from './Icon.jsx'

export default function Hero({ onCopy }) {
  return (
    <section className="card hero">
      <div className="hero-text">
        <p className="role">{profile.role}</p>
        <h1>{profile.headline}</h1>
        <p className="sub">{profile.intro}</p>
        <div className="btns">
          <a className="btn" href="#work">View my work</a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </div>
        <div className="reach">
          <button type="button" className="copy" aria-label={`Copy email address ${profile.email}`} onClick={onCopy}>
            {profile.email}<Icon name="copy" />
          </button>
          <span><SocialLinks /></span>
        </div>
      </div>
      <figure className="portrait">
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="800" height="1000" fetchPriority="high" />
        <figcaption><i></i>{profile.availability}</figcaption>
      </figure>
    </section>
  )
}
