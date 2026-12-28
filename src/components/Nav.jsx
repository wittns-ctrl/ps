import { profile, nav } from '../data.js'
import Logo from './Logo.jsx'

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#main" aria-label={`${profile.name}, back to top`}>
          <Logo size={32} />
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Main">
          {nav.map(n => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <a className="btn small" href="#contact">Contact</a>
      </div>
    </header>
  )
}
