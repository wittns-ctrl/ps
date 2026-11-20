import { useRef, useState } from 'react'
import Hero from './components/Hero.jsx'
import { Stack, Services, About, Projects, Skills, Education } from './components/Sections.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data.js'

export default function App() {
  const [toast, setToast] = useState({ show: false, text: '' })
  const timer = useRef()

  async function copyEmail() {
    let text = 'Email copied'
    try { await navigator.clipboard.writeText(profile.email) } catch { text = profile.email }
    setToast({ show: true, text })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 1800)
  }

  return (
    <>
      <div className="wrap">
        <Hero onCopy={copyEmail} />
        <Stack />
        <Services />
        <About />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </div>
      <div className={`toast${toast.show ? ' show' : ''}`} role="status">{toast.text}</div>
    </>
  )
}
