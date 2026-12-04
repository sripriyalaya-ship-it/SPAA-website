import { useEffect, useState } from 'react'
import { academy, about, activities, journey, galleryCategories, gallery, videos, events, contact } from './data/academyContent'

const nav = [['home','Home'],['about','About Us'],['activities','Activities'],['journey','Our Journey'],['gallery','Gallery'],['events','Events'],['contact','Contact Us']]
const Title = ({ t, light }: { t: string; light?: boolean }) => (<div className={'title' + (light ? ' light' : '')}><h2>{t}</h2><span className="orn">❖</span></div>)

function Video({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false)
  return on ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media" allowFullScreen />
    : <button className="vid" onClick={() => setOn(true)}>▶ {title}</button>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [cat, setCat] = useState('All')
  const [box, setBox] = useState<number | null>(null)
  const shown = gallery.filter(g => cat === 'All' || g.category === cat)

  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    nav.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const targets = document.querySelectorAll('.title,.intro .two > *, .card,.row,.timeline article,.ph,.vid,.filters')
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        reveal.unobserve(entry.target)
      }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    targets.forEach(el => { el.classList.add('reveal'); reveal.observe(el) })
    return () => reveal.disconnect()
  }, [])

  useEffect(() => {
    const header = document.querySelector('.hdr')
    const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (box === null) return
      if (e.key === 'Escape') setBox(null)
      if (e.key === 'ArrowRight') setBox((box + 1) % shown.length)
      if (e.key === 'ArrowLeft') setBox((box - 1 + shown.length) % shown.length)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [box, shown.length])

  const c = contact
  return (<>
    <header className="hdr"><a href="#home" className="brand"><img src={academy.logo} width="58" height="76" alt="Sri Priyalaya Arts Academy crest" /><span><b>{academy.name}</b><small>{academy.established}</small></span></a>
      <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
      <nav className={menu ? 'open' : ''}>{nav.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setMenu(false)}>{l}</a>)}</nav></header>
    <main>
      <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(115deg,rgba(24,19,37,.82),rgba(40,34,54,.58)),url(${academy.hero})` }}>
        <div className="hero-glow" aria-hidden="true" />
        <div className="frame"><img src={academy.logo} width="100" height="142" alt="Sri Priyalaya Arts Academy crest" /><p className="eyebrow">{academy.established} · THE ART OF EXPRESSION</p><h1>{academy.name}</h1><p className="lead">{academy.headline}</p><p>{academy.intro}</p><div className="founder-intro"><strong>{academy.founder}</strong><span>{academy.qualifications}</span><span>{academy.designation}</span></div>
          <div className="btns"><a className="btn" href="#about">Explore Our Academy <span aria-hidden="true">↗</span></a><a className="btn ghost" href="#contact">Contact Us</a></div></div></section>
      <div className="ticker" aria-label="Academy disciplines"><div className="ticker-track"><span>BHARATANATYAM <i>✦</i> CULTURE <i>✦</i> CREATIVITY <i>✦</i> TRADITION <i>✦</i> EXPRESSION <i>✦</i> </span><span aria-hidden="true">BHARATANATYAM <i>✦</i> CULTURE <i>✦</i> CREATIVITY <i>✦</i> TRADITION <i>✦</i> EXPRESSION <i>✦</i> </span></div></div>
      <section className="sec intro"><div className="wrap two"><img src={academy.introPhoto} width="600" height="400" loading="lazy" alt="Academy photograph" /><div><Title t="Welcome" /><p>{academy.intro}</p></div></div></section>
      <section id="about" className="sec alt"><div className="wrap"><Title t="About Us" />
        <div className="grid">{([['Our Story',about.history],['Vision',about.vision],['Mission',about.mission],['Teaching Philosophy',about.philosophy],['Values',about.values],['Artistic Approach',about.approach]] as const).map(([h, t]) => <article key={h} className="card"><span className="card-mark">✦</span><h3>{h}</h3><p>{t}</p></article>)}</div></div></section>
      <section id="activities" className="sec"><div className="wrap"><Title t="Activities & Classes" />
        {activities.map((a, i) => <article key={i} className={'row' + (i % 2 ? ' rev' : '')}><div className="row-image"><img src={a.photo} width="600" height="400" loading="lazy" alt={a.name} /></div><div><span className="eyebrow">LEARN · PRACTISE · PERFORM</span><h3>{a.name}</h3><p>{a.description}</p>{a.info && <p className="note">{a.info}</p>}</div></article>)}</div></section>
      <section id="journey" className="sec dark"><div className="wrap"><Title t="Our Journey & Achievements" light />
        <div className="timeline">{journey.map((j, i) => <article key={i}><span className="yr">{j.year}</span><h3>{j.title}</h3><p>{j.text}</p><img src={j.photo} width="600" height="400" loading="lazy" alt={j.title} /></article>)}</div></div></section>
      <section id="gallery" className="sec"><div className="wrap"><Title t="Gallery" />
        <div className="filters">{['All', ...galleryCategories].map(k => <button key={k} className={cat === k ? 'on' : ''} onClick={() => setCat(k)}>{k}</button>)}</div>
        <div className="masonry">{shown.map((g, i) => <button key={i} className="ph" onClick={() => setBox(i)}><img src={g.thumb} width="600" height="400" loading="lazy" alt={g.alt} /></button>)}</div>
        {videos.length > 0 && <div className="vids">{videos.map(v => <Video key={v.id} {...v} />)}</div>}</div></section>
      <section id="events" className="sec alt"><div className="wrap"><Title t="Events & Updates" />
        <div className="grid">{events.map((e, i) => <article key={i} className="card"><img src={e.photo} width="600" height="400" loading="lazy" alt={e.title} /><span className="yr">{e.date}</span><h3>{e.title}</h3><p>{e.description}</p>{e.info && <p className="note">{e.info}</p>}</article>)}</div></div></section>
      <section id="contact" className="sec"><div className="wrap narrow"><Title t="Contact Us" />
        <p>{c.address}</p>
        <div className="btns">{c.phone && <a className="btn" href={`tel:${c.phone}`}>Call {c.phone}</a>}{c.email && <a className="btn" href={`mailto:${c.email}`}>{c.email}</a>}
          {c.whatsapp && <a className="btn" href={`https://wa.me/${c.whatsapp}`}>WhatsApp</a>}{c.mapsUrl && <a className="btn ghost dk" href={c.mapsUrl}>Directions</a>}</div>
        <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="contact" /><p hidden><input name="bot-field" /></p>
          <input name="name" placeholder="Your name" required /><input name="email" type="email" placeholder="Email" required /><textarea name="message" rows={4} placeholder="Message" required /><button className="btn">Send Message <span aria-hidden="true">→</span></button></form></div></section>
    </main>
    <footer className="ftr"><div className="wrap fgrid"><div><img src={academy.logo} width="64" height="88" alt="Sri Priyalaya Arts Academy crest" /><h3>{academy.name}</h3><p>{academy.established}</p><p>{academy.founder}<br />{academy.designation}</p></div>
      <div>{nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
      <div><p>{c.address}</p>{c.phone && <p>{c.phone}</p>}{c.email && <p>{c.email}</p>}{c.social.map(s => <a key={s.url} href={s.url} rel="noopener">{s.label}</a>)}</div></div>
      <p className="copy">© {new Date().getFullYear()} {academy.name}. All rights reserved.</p></footer>
    {box !== null && shown[box] && <div className="lb" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setBox(null)}><button aria-label="Close" onClick={() => setBox(null)}>✕</button><img src={shown[box].src} alt={shown[box].alt} onClick={e => e.stopPropagation()} /></div>}
  </>)
}
