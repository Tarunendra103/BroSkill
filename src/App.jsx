import { useEffect, useRef, useState } from 'react'
import BrowserWindow from './components/BrowserWindow.jsx'
import ZoomHero from './components/ZoomHero.jsx'
import Mockup from './components/Mockups.jsx'
import { contact, steps, team, projects, process } from './data.js'

const waLink = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent('Hi broskill, I would like a free audit of my website.')}`

function Nav() {
  const [open, setOpen] = useState(false)
  const links = [['#work', 'Work'], ['#services', 'Services'], ['#team', 'Team'], ['#contact', 'Contact']]
  return (
    <header className="nav">
      <div className="nav-in">
        <a href="#main" className="wordmark" aria-label="broskill home">broskill</a>
        <nav id="nav-links" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
        </nav>
        <a href="#contact" className="btn btn-sm">Get a free audit</a>
        <button className="nav-toggle" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}

function useStory(blockRefs) {
  const [state, setState] = useState({ stage: 0, t: 0 })
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const line = window.innerWidth < 900 ? vh * 0.78 : vh * 0.5
      let stage = 0
      let t = 0
      blockRefs.current.forEach((el, i) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= line) {
          stage = i
          t = Math.min(1, Math.max(0, (line - r.top) / r.height))
        }
      })
      setState((s) => (s.stage === stage && Math.abs(s.t - t) < 0.005 ? s : { stage, t }))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [blockRefs])
  return state
}

function Story() {
  const blocks = useRef([])
  const { stage, t } = useStory(blocks)
  return (
    <section className="story" aria-labelledby="story-h">
      <div className="story-window">
        <div className="story-sticky">
          <BrowserWindow stage={stage} t={t} />
        </div>
      </div>
      <div className="story-text">
        <div className={`block hero ${stage === 0 ? 'is-on' : ''}`} ref={(el) => (blocks.current[0] = el)}>
          <h2 id="story-h" className="hero-h">Watch a website get fixed.</h2>
          <p className="hero-p">
            This sample shop site is slow, cluttered, and hard to order from. Keep scrolling and we'll take it through all four of our services.
          </p>
        </div>
        <div id="services" className="services-anchor" />
        {steps.map((s, i) => (
          <article key={s.id} className={`block step ${stage === i + 1 ? 'is-on' : ''}`} ref={(el) => (blocks.current[i + 1] = el)}>
            <p className="step-n">Step {i + 1} of 4: {s.title}</p>
            <h2 className="step-h">{s.heading}</h2>
            <p className="step-p">{s.body}</p>
            <ul className="step-facts">
              {s.facts.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-h">
      <div className="section-head">
        <h2 id="work-h" className="h2">Selected work</h2>
        <p className="lede">Two products our team designed and built, plus three concept projects that show how we handle the jobs clients ask for most.</p>
      </div>
      <ul className="work-list">
        {projects.map((p) => (
          <li key={p.id} className={`work-item work-${p.id}`}>
            <div className="work-visual">
              <Mockup id={p.id} />
            </div>
            <div className="work-text">
              <p className="work-meta">
                <span className={`tag ${p.kind === 'build' ? 'tag-build' : ''}`}>{p.kind === 'build' ? 'Built by our team' : 'Concept'}</span>
                <span>{p.type}</span>
              </p>
              <h3 className="work-name">{p.name}</h3>
              <p className="work-summary">{p.summary}</p>
              <ul className="work-did">
                {p.did.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Team() {
  return (
    <section className="section team" id="team" aria-labelledby="team-h">
      <div className="section-head">
        <h2 id="team-h" className="h2">Four people. One team.</h2>
        <p className="lede">Two of us build. Two of us talk to you. You always know who to call.</p>
      </div>
      <ul className="team-list">
        {team.map((m) => (
          <li key={m.name} className="person">
            <span className="mono" aria-hidden="true">{m.initials}</span>
            <div className="person-main">
              <h3 className="person-name">{m.name}</h3>
              <p className="person-role">{m.role}</p>
              {m.link && (
                <a className="person-link" href={m.link.url} target="_blank" rel="noreferrer" aria-label={`${m.link.label} of ${m.name} (opens in a new tab)`}>
                  {m.link.label}
                  <svg aria-hidden="true" viewBox="0 0 12 12" width="11" height="11"><path d="M3.5 2.5h6v6M9.5 2.5 2.5 9.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                </a>
              )}
            </div>
            <p className="person-line">{m.line}</p>
            <span className="person-group">{m.group}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Process() {
  return (
    <section className="section process" aria-labelledby="process-h">
      <div className="section-head">
        <h2 id="process-h" className="h2">How a project runs</h2>
        <p className="lede">A fixed price before we start, and progress you can see every few days.</p>
      </div>
      <ol className="process-list">
        {process.map((p, i) => (
          <li key={p.title}>
            <span className="process-n">{i + 1}</span>
            <h3 className="process-h">{p.title}</h3>
            <p className="process-time">{p.time}</p>
            <p className="process-p">{p.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Contact() {
  const [values, setValues] = useState({ name: '', reach: '', site: '', problem: '', company: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState('')

  const set = (k) => (e) => {
    setValues({ ...values, [k]: e.target.value })
    if (errors[k]) setErrors({ ...errors, [k]: undefined })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    const next = {}
    if (!values.name.trim()) next.name = 'Enter your name.'
    if (!values.reach.trim()) next.reach = 'Enter a phone number or email so we can reply.'
    else if (!/@|\d{8,}/.test(values.reach.replace(/\s/g, ''))) next.reach = 'Enter a valid phone number or email.'
    setErrors(next)
    if (Object.keys(next).length) return

    setSending(true)
    setSendError('')
    try {
      // Form-encoded POST so the browser sends it without a CORS preflight.
      const body = new URLSearchParams({
        name: values.name.trim(),
        reach: values.reach.trim(),
        site: values.site.trim(),
        problem: values.problem.trim(),
        page: window.location.href,
        company: values.company,
      })
      await fetch(contact.auditEndpoint, { method: 'POST', mode: 'no-cors', body })
      setSent(true)
    } catch {
      setSendError(`Your request didn't send. Check your connection and try again, or message us on WhatsApp at ${contact.whatsappLabel}.`)
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <div className="contact-grid">
        <div>
          <h2 id="contact-h" className="contact-h">Send us your website. We'll send back what's slowing it down.</h2>
          <p className="lede">Free, within one working day. No sales call unless you ask for one.</p>
          <dl className="contact-details">
            <div><dt>WhatsApp</dt><dd><a className="link" href={waLink} target="_blank" rel="noreferrer">{contact.whatsappLabel}</a></dd></div>
            <div><dt>Call</dt><dd><a className="link" href={contact.phoneLink}>{contact.whatsappLabel}</a></dd></div>
            <div><dt>Email</dt><dd><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Based in</dt><dd>{contact.city}. Working with clients across India and abroad.</dd></div>
          </dl>
        </div>
        {sent ? (
          <div className="sent" role="status">
            <p className="sent-h">Audit request received</p>
            <p>Thanks, {values.name.trim().split(' ')[0]}. We'll reply within one working day.</p>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            <label>
              <span>Your name</span>
              <input value={values.name} onChange={set('name')} autoComplete="name" placeholder="Riya Sharma" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
              {errors.name && <em id="e-name">{errors.name}</em>}
            </label>
            <label>
              <span>Phone or email</span>
              <input value={values.reach} onChange={set('reach')} placeholder="98765 43210" aria-invalid={!!errors.reach} aria-describedby={errors.reach ? 'e-reach' : undefined} />
              {errors.reach && <em id="e-reach">{errors.reach}</em>}
            </label>
            <label>
              <span>Your website <small>(optional)</small></span>
              <input value={values.site} onChange={set('site')} inputMode="url" placeholder="yourshop.in" />
            </label>
            <label>
              <span>What should we look at? <small>(optional)</small></span>
              <textarea rows="3" value={values.problem} onChange={set('problem')} placeholder="It's slow on phones, and nobody uses the order form." />
            </label>
            {sendError && <p className="form-error" role="alert">{sendError}</p>}
            <label className="trap" aria-hidden="true">
              <span>Company</span>
              <input tabIndex={-1} autoComplete="off" value={values.company} onChange={set('company')} />
            </label>
            <button type="submit" className="btn" disabled={sending} aria-busy={sending}>{sending ? 'Sending…' : 'Get a free audit'}</button>
          </form>
        )}
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        <ZoomHero waLink={waLink} />
        <Story />
        <Work />
        <Team />
        <Process />
        <Contact />
      </main>
      <footer className="footer">
        <span className="wordmark">broskill</span>
        <span>Built by bros, made for brands.</span>
        <span>© 2026 broskill</span>
      </footer>
    </>
  )
}
