import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Check, Code2, MessageCircle, Palette, Plus, Search, Sparkles, Users, X } from 'lucide-react'

const starterSkills = [
  { id: 'skill-figma', title: 'Figma & interface prototyping', category: 'Design', direction: 'Offering', description: 'Happy to walk through wireframes, components and a small prototype together.', owner: 'Campus peer', level: 'Intermediate' },
  { id: 'skill-python', title: 'Python fundamentals', category: 'Technology', direction: 'Offering', description: 'Practice the basics with short exercises and friendly code reviews.', owner: 'Campus peer', level: 'Beginner friendly' },
  { id: 'skill-speaking', title: 'Public speaking practice', category: 'Creative', direction: 'Offering', description: 'Looking for a practice partner for presentations and interview introductions.', owner: 'Campus peer', level: 'All levels' },
  { id: 'skill-resume', title: 'Resume feedback', category: 'Career', direction: 'Offering', description: 'Swap a second pair of eyes on a resume or internship application.', owner: 'Campus peer', level: 'Peer review' },
  { id: 'skill-hindi', title: 'Conversational Hindi', category: 'Languages', direction: 'Seeking', description: 'Would love to practice everyday conversations in a relaxed setting.', owner: 'Campus peer', level: 'Beginner' },
  { id: 'skill-guitar', title: 'Beginner guitar chords', category: 'Creative', direction: 'Seeking', description: 'Looking for someone to show a few starter chords and simple songs.', owner: 'Campus peer', level: 'Beginner' },
]

const skillCategories = ['All', 'Technology', 'Design', 'Creative', 'Career', 'Languages']

function stored(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage`, error)
    return fallback
  }
}

export default function SkillSwapHub({ profile, onToast }) {
  const [listings, setListings] = useState(() => stored('cb-skill-listings', starterSkills))
  const [requests, setRequests] = useState(() => stored('cb-skill-requests', []))
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [direction, setDirection] = useState('All')
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'Technology', direction: 'Offering', description: '', level: 'All levels' })

  useEffect(() => {
    try {
      localStorage.setItem('cb-skill-listings', JSON.stringify(listings))
      localStorage.setItem('cb-skill-requests', JSON.stringify(requests))
    } catch (error) {
      console.error('Unable to save Skill Swap Hub preferences', error)
    }
  }, [listings, requests])

  const filtered = useMemo(() => listings.filter((item) => {
    const term = search.trim().toLowerCase()
    return (category === 'All' || item.category === category)
      && (direction === 'All' || item.direction === direction)
      && (!term || `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(term))
  }), [listings, search, category, direction])

  const submit = (event) => {
    event.preventDefault()
    const title = form.title.trim()
    const description = form.description.trim()
    if (title.length < 4 || description.length < 10) return onToast?.('Add a skill title and a little more detail.', 'error')
    setListings((current) => [{
      ...form,
      title,
      description,
      id: `skill-${Date.now()}`,
      owner: profile?.name || 'Student',
      level: form.level.trim() || 'All levels',
      local: true,
    }, ...current])
    setForm({ title: '', category: 'Technology', direction: 'Offering', description: '', level: 'All levels' })
    setFormOpen(false)
    onToast?.('Your Skill Swap listing is saved on this device.')
  }

  const toggleRequest = (id) => {
    setRequests((current) => current.includes(id) ? current.filter((requestId) => requestId !== id) : [...current, id])
    onToast?.(requests.includes(id) ? 'Connection request removed.' : 'Interest saved on this device. Reach out in person to arrange a swap.')
  }

  return <div className="module-page skill-swap-page">
    <header className="skill-swap-hero">
      <div className="skill-swap-orbit" /><span className="skill-swap-kicker"><Sparkles size={14} /> LEARN FROM EACH OTHER</span>
      <h1>Skill Swap Hub</h1><p>Share what you know. Find someone who knows what you want to learn.</p>
      <button className="skill-swap-create" onClick={() => setFormOpen(true)}><Plus size={16} />Share a skill</button>
      <div className="skill-swap-hero-art"><div><Users size={27} /></div><span /><span /></div>
    </header>
    <div className="skill-swap-demo-note"><Sparkles size={14} />Peer listings in this MVP are demonstrations. New listings and saved interest are stored in this browser.</div>
    <section className="skill-swap-content">
      <div className="skill-swap-content-heading"><div><span className="notice-section-kicker">CAMPUS COMMUNITY</span><h2>Find your next learning partner</h2></div><span>{filtered.length} {filtered.length === 1 ? 'listing' : 'listings'}</span></div>
      <div className="skill-swap-controls">
        <label><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search skills..." aria-label="Search skills" /></label>
        <div className="skill-swap-direction">{['All', 'Offering', 'Seeking'].map((value) => <button key={value} className={direction === value ? 'skill-swap-selected' : ''} onClick={() => setDirection(value)}>{value}</button>)}</div>
      </div>
      <div className="skill-swap-categories">{skillCategories.map((value) => <button key={value} className={category === value ? 'skill-swap-selected' : ''} onClick={() => setCategory(value)}>{value}</button>)}</div>
      {filtered.length ? <div className="skill-swap-grid">{filtered.map((item, index) => {
        const requested = requests.includes(item.id)
        const Icon = item.category === 'Design' ? Palette : item.category === 'Technology' ? Code2 : item.category === 'Career' ? BookOpen : MessageCircle
        return <motion.article key={item.id} className="skill-swap-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * .035, .2) }}>
          <div className="skill-swap-card-top"><span className="skill-swap-card-icon"><Icon size={18} /></span><span className={item.direction === 'Offering' ? 'skill-swap-offering' : 'skill-swap-seeking'}>{item.direction}</span></div>
          <span className="skill-swap-category">{item.category} · {item.level}</span><h3>{item.title}</h3><p>{item.description}</p>
          <div className="skill-swap-card-footer"><span><span className="skill-swap-avatar">{(item.owner || 'P').slice(0, 1)}</span>{item.owner}</span><button className={requested ? 'skill-swap-requested' : ''} onClick={() => toggleRequest(item.id)}>{requested ? <><Check size={14} />Interested</> : <>{item.direction === 'Offering' ? 'Ask to learn' : 'Offer to teach'}<ArrowRight size={14} /></>}</button></div>
        </motion.article>
      })}</div> : <div className="notice-empty"><div><Search size={22} /></div><h3>No matching skills</h3><p>Try a different search or category, or share a skill of your own.</p></div>}
    </section>
    <AnimatePresence>{formOpen && <motion.div className="notice-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && setFormOpen(false)}>
      <motion.section className="skill-swap-form-modal" role="dialog" aria-modal="true" aria-labelledby="skill-swap-form-title" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
        <div className="notice-editor-heading"><span><small>GROW TOGETHER</small><h2 id="skill-swap-form-title">Share a skill</h2></span><button className="notice-action-icon" onClick={() => setFormOpen(false)} aria-label="Close form"><X size={18} /></button></div>
        <form className="skill-swap-form" onSubmit={submit}>
          <label>Skill or topic<input required minLength="4" maxLength="90" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Intro to Python" /></label>
          <label>I'm<select value={form.direction} onChange={(event) => setForm({ ...form, direction: event.target.value })}><option>Offering</option><option>Seeking</option></select></label>
          <label>Category<select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{skillCategories.filter((item) => item !== 'All').map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Experience or level<input value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })} maxLength="50" placeholder="All levels" /></label>
          <label>Details<textarea required minLength="10" maxLength="280" rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What would you like to teach or learn?" /></label>
          <div className="notice-editor-actions"><button type="button" className="notice-secondary-button" onClick={() => setFormOpen(false)}>Cancel</button><button className="notice-primary-button"><Plus size={15} />Save listing</button></div>
        </form>
      </motion.section>
    </motion.div>}</AnimatePresence>
  </div>
}
