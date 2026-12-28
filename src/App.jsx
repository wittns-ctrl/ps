import { useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import { Stack, Services, About, Projects, Skills, Education } from './components/Sections.jsx'
import Contact from './components/Contact.jsx'
import { profile } from './data.js'

export default function App() {
  const [toast, setToast] = useState({ show: false, text: '' })
  const timer = useRef()

  function notify(text, ms = 1800) {
    setToast({ show: true, text })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), ms)
  }

  async function copyEmail(successText = 'Email copied') {
    try {
      await navigator.clipboard.writeText(profile.email)
      notify(successText, 2600)
    } catch {
      notify(profile.email, 4000)
    }
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main">
        <Hero onCopy={() => copyEmail()} />
        <Stack />
        <Projects />
        <Services />
        <Skills />
        <About />
        <Education />
        <Contact onCopy={() => copyEmail('Email address copied')} notify={notify} />
      </main>
      <div className={`toast${toast.show ? ' show' : ''}`} role="status">{toast.text}</div>
    </>
  )
}
