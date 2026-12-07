import { useEffect, useRef, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation, useParams } from 'react-router-dom'
import { categories, contact } from './data.js'
import dims from './dims.json'

/* Image that keeps its full shape (never cropped). Missing file -> placeholder, or hidden. */
function Photo({ src, alt, onClick, hide, className = '' }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    if (hide) return null
    return <div className={`ph ${className}`} role="img" aria-label="Photo coming soon"><span>Photo coming soon</span></div>
  }
  const d = dims[src]
  return <img className={className} src={src} alt={alt} width={d?.[0]} height={d?.[1]} loading="lazy" decoding="async" onError={() => setOk(false)} onClick={onClick} />
}

/* Cover tile: full image shown inside, with a blurred copy of itself filling the frame */
function Cover({ src, alt }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className="ph cover"><span>Photo coming soon</span></div>
  return (
    <div className="cover">
      <img className="cover-bg" src={src} alt="" aria-hidden="true" />
      <img className="cover-fg" src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
    </div>
  )
}

/* Scroll reveal */
function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</div>
}

/* Cursor-following glow on any element with onPointerMove={glow} */
const glow = (e) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function Background() {
  useEffect(() => {
    const move = (e) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`)
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <div className="bg" aria-hidden="true"><i className="b1" /><i className="b2" /><i className="b3" /><i className="spot" /></div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [pathname])
  return (
    <header className="header glass">
      <Link to="/" className="logo">Spaceglow<small>Interiors</small></Link>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
      <nav className={open ? 'nav open' : 'nav'}>
        {categories.map((c) => <NavLink key={c.slug} to={`/${c.slug}`}>{c.nav || c.title}</NavLink>)}
        <a href="#contact" className="pill">Get a quote</a>
      </nav>
    </header>
  )
}

function BeforeAfter({ before, after, caption, labels = ['Before', 'After'] }) {
  const [pos, setPos] = useState(50)
  return (
    <figure className="ba glass">
      <div className="ba-frame">
        <Cover src={after} alt={labels[1]} />
        <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Cover src={before} alt={labels[0]} /></div>
        <div className="ba-handle" style={{ left: `${pos}%` }}><b /></div>
        <span className="tag tag-l">{labels[0]}</span>
        <span className="tag tag-r">{labels[1]}</span>
        <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Compare" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

function Lightbox({ list, index, setIndex }) {
  const item = list[index]
  const step = (d) => setIndex((index + d + list.length) % list.length)
  useEffect(() => {
    const k = (e) => (e.key === 'Escape' ? setIndex(null) : e.key === 'ArrowRight' ? step(1) : e.key === 'ArrowLeft' && step(-1))
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })
  return (
    <div className="lightbox" onClick={() => setIndex(null)}>
      <img src={item.src} alt={item.alt} onClick={(e) => e.stopPropagation()} />
      <button className="lb prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">‹</button>
      <button className="lb next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">›</button>
      <button className="lb close" onClick={() => setIndex(null)}>Close</button>
    </div>
  )
}

/* Masonry keeps every photo at its natural shape */
function Masonry({ items, hide }) {
  const [i, setI] = useState(null)
  const visible = items
  return (
    <>
      <div className="masonry">
        {visible.map((it, n) => (
          <Reveal key={it.src + n}><Photo src={it.src} alt={it.alt} hide={hide} onClick={() => setI(n)} /></Reveal>
        ))}
      </div>
      {i !== null && <Lightbox list={visible} index={i} setIndex={setI} />}
    </>
  )
}

function Home() {
  const [filter, setFilter] = useState('all')
  const seen = new Set()
  const real = categories.flatMap((c) => c.items.map((it) => ({ ...it, cat: c.slug }))).filter((x) => !seen.has(x.src) && seen.add(x.src))
  const shown = filter === 'all' ? real : real.filter((x) => x.cat === filter)
  const ba = categories.find((c) => c.slug === 'tv-stands').beforeAfter
  const ba2 = categories.find((c) => c.slug === 'offices').beforeAfter
  return (
    <>
      <section className="hero" onPointerMove={glow}>
        <div className="hero-word" aria-hidden="true">SPACEGLOW</div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Spaceglow Interiors, South Africa</p>
            <h1>Designing spaces.<br />Building them by hand.</h1>
            <p className="sub">Ceilings, TV walls, kitchens, cupboards, offices, painting and tiling, measured twice and finished to the millimetre.</p>
            <div className="actions">
              <Link className="btn" to="/ceilings">View projects</Link>
              <a className="btn ghost" href={contact.whatsapp}>WhatsApp us</a>
            </div>
          </div>
          <div className="hero-shot glass"><Cover src="/images/tvstand-after.png" alt="Finished TV unit with blue LED lighting" /></div>
          <div className="chips">
            <div className="chip glass"><b>7</b><span>trades under one roof</span></div>
            <div className="chip glass"><b>SA-wide</b><span>work across the country</span></div>
            <div className="chip glass"><b>Free</b><span>quotes on WhatsApp</span></div>
          </div>
        </div>
      </section>

      <div className="ruler" aria-hidden="true" />

      <section className="wrap">
        <Reveal><h2>Complete carpentry for every space</h2></Reveal>
        <div className="cats">
          {categories.map((c) => (
            <Reveal key={c.slug}>
              <Link to={`/${c.slug}`} className="cat glass" onPointerMove={glow}>
                <Cover src={c.cover} alt={c.title} />
                <div className="cat-body"><h3>{c.title}</h3><p>{c.blurb}</p><span className="go">View {c.title.toLowerCase()}</span></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="wrap">
        <Reveal><h2>Spaces that speak for the work</h2></Reveal>
        <div className="filters">
          {[{ slug: 'all', title: 'All work' }, ...categories.filter((c) => c.items.length)].map((c) => (
            <button key={c.slug} className={filter === c.slug ? 'on' : ''} onClick={() => setFilter(c.slug)}>{c.title}</button>
          ))}
        </div>
        <Masonry key={filter} items={shown} hide />
      </section>

      <section className="wrap duo">
        <Reveal><h2>From bare wall to finished unit</h2><BeforeAfter {...ba} /></Reveal>
        <Reveal><h2>Offices, built from the studs up</h2><BeforeAfter {...ba2} /></Reveal>
      </section>
    </>
  )
}

function Category() {
  const { slug } = useParams()
  const cat = categories.find((c) => c.slug === slug)
  if (!cat) return <section className="wrap"><h2>Page not found</h2><Link to="/">Back to home</Link></section>
  return (
    <section className="wrap page">
      <div className="page-word" aria-hidden="true">{cat.title.split(' ')[0]}</div>
      <h1>{cat.title}</h1>
      <p className="sub">{cat.blurb}</p>
      {cat.beforeAfter && <BeforeAfter {...cat.beforeAfter} />}
      {cat.items.length > 0 && <Masonry key={slug} items={cat.items} />}
      {cat.videos && (
        <>
          <h2>Watch the work</h2>
          <div className="videos">{cat.videos.map((v) => <Video key={v.src} {...v} />)}</div>
        </>
      )}
    </section>
  )
}

function Video({ src, title, poster }) {
  const [ok, setOk] = useState(true)
  if (!ok) return <div className="ph video-ph"><span>Video coming soon</span></div>
  return (
    <video controls muted playsInline preload="none" poster={poster} title={title} onError={() => setOk(false)}>
      <source src={src} type="video/mp4" onError={() => setOk(false)} />
    </video>
  )
}

function ContactForm() {
  const [f, setF] = useState({ name: '', phone: '', service: categories[0].title, message: '', method: 'whatsapp', 'bot-field': '' })
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const body = new URLSearchParams({ 'form-name': 'contact', ...f }).toString()
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body })
      setStatus(r.ok ? 'sent' : 'error')
    } catch { setStatus('error') }
  }
  if (status === 'sent')
    return (
      <div className="form glass done" role="status">
        <h3>Thank you, {f.name.split(' ')[0] || 'friend'}!</h3>
        <p>We'll {f.method === 'call' ? 'call' : 'WhatsApp'} you on {f.phone} as soon as we can.</p>
        <a className="btn" href={contact.whatsapp}>Chat on WhatsApp now</a>
      </div>
    )
  return (
    <form className="form glass" onSubmit={submit} onPointerMove={glow}>
      <h3>Request a quote</h3>
      <p className="hp"><label>Leave empty<input name="bot-field" value={f['bot-field']} onChange={set('bot-field')} tabIndex="-1" autoComplete="off" /></label></p>
      <label>Your name<input required name="name" value={f.name} onChange={set('name')} autoComplete="name" /></label>
      <label>Phone number<input required name="phone" type="tel" inputMode="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
      <label>What do you need?
        <select name="service" value={f.service} onChange={set('service')}>
          {categories.map((c) => <option key={c.slug}>{c.title}</option>)}
          <option>Something else</option>
        </select>
      </label>
      <label>Details (size, location, ideas)<textarea name="message" rows="3" value={f.message} onChange={set('message')} /></label>
      <fieldset className="choice">
        <legend>How should we reach you?</legend>
        {[['whatsapp', 'WhatsApp me'], ['call', 'Call me']].map(([v, t]) => (
          <label key={v} className={f.method === v ? 'on' : ''}>
            <input type="radio" name="method" value={v} checked={f.method === v} onChange={set('method')} />{t}
          </label>
        ))}
      </fieldset>
      <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send request'}</button>
      {status === 'error' && (
        <p className="err" role="alert">That didn't send. Please <a href={contact.whatsapp}>WhatsApp</a>, <a href={`tel:${contact.tel}`}>call</a> or <a href={`mailto:${contact.email}`}>email</a> us instead.</p>
      )}
    </form>
  )
}

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="ruler" aria-hidden="true" />
      <div className="wrap footer-in">
        <div className="footer-info">
          <h2>Let's create something worth looking at</h2>
          <p>{contact.areas}</p>
          <div className="reach">
            <a className="btn" href={`tel:${contact.tel}`}>Call {contact.phone}</a>
            <a className="btn ghost" href={contact.whatsapp}>WhatsApp {contact.phone}</a>
            <a className="mail" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <ContactForm />
      </div>
      <p className="copy">© {new Date().getFullYear()} {contact.name}</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Background />
      <Header />
      <main key={useLocation().pathname} className="fade">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<Category />} />
        </Routes>
      </main>
      <Footer />
      <a className="fab" href={contact.whatsapp} aria-label="WhatsApp Spaceglow Interiors">WhatsApp</a>
    </>
  )
}
