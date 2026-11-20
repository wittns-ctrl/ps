import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import SocialLinks from './SocialLinks.jsx'
import { profile, socials } from '../data.js'

export default function Contact() {
  const whatsapp = socials.find(s => s.label === 'WhatsApp')
  return (
    <Reveal className="card alt contact" id="contact">
      <div className="hand"><Icon name="hand" /></div>
      <h2>Tell me about your next project</h2>
      <p className="sub">Open to backend roles, freelance work and collaborations. Email or WhatsApp me for any enquiries.</p>
      <div className="btns">
        <a className="btn" href={`mailto:${profile.email}`}>✉ Email Me</a>
        {whatsapp && <a className="btn ghost" href={whatsapp.href} target="_blank" rel="noopener">WhatsApp</a>}
      </div>
      <div className="foot">
        <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
        <span><SocialLinks /></span>
      </div>
    </Reveal>
  )
}
