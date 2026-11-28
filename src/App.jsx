import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Bell, BookOpen, CalendarDays, Check,
  CheckCheck, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3, Coffee,
  Compass, Filter, GraduationCap, LayoutDashboard, MapPin, Menu, MessageCircle,
  MoreHorizontal, Plus, Search, Send, Settings, Sparkles, Star, Users, X,
  Bookmark, BriefcaseBusiness, CalendarCheck, Camera, CheckCircle2, ChevronUp,
  CircleUserRound, Clock, Heart, ImagePlus, Laptop, LifeBuoy, LogOut, Mail,
  Map, Megaphone, MessageSquare, Moon, PartyPopper, Pencil, Phone, Pin, PlusCircle,
  SearchX, SlidersHorizontal, Smile, Sun, Trash2, Trophy, Upload, UserRound, Utensils,
  UserRoundCheck, WalletCards, WandSparkles,
} from 'lucide-react'
import NoticeBoard from './NoticeBoard'
import SkillSwapHub from './SkillSwapHub'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const eventSeed = [
  { id: 'e1', title: 'Afterglow: The Annual Fest', category: 'Culture', date: 2, time: '5:30 PM', location: 'The Quad', attendees: 248, color: 'violet', image: image('photo-1492684223066-81342ee5ff30'), featured: true, description: 'One night, a thousand stories. Join us for live music, food stalls, and the kind of sunset you only get on campus.' },
  { id: 'e2', title: 'Build What Matters', category: 'Workshop', date: 4, time: '10:00 AM', location: 'Innovation Lab', attendees: 64, color: 'blue', image: image('photo-1519389950473-47ba0277781c'), description: 'A hands-on product design sprint for curious minds. Bring an idea; leave with a prototype.' },
  { id: 'e3', title: 'Midnight Run Club', category: 'Wellness', date: 6, time: '7:00 PM', location: 'East Gate', attendees: 38, color: 'mint', image: image('photo-1552674605-db6ffd4facb5'), description: 'Easy pace, good company. A relaxed 5K loop followed by chai and a stretch session.' },
  { id: 'e4', title: 'Open Mic: Unfiltered', category: 'Culture', date: 8, time: '6:00 PM', location: 'Black Box Theatre', attendees: 91, color: 'pink', image: image('photo-1506157786151-b8491531f063'), description: 'Poetry, music, comedy, and everything in between. The mic is yours for five minutes.' },
  { id: 'e5', title: 'Startup Stories Live', category: 'Career', date: 11, time: '3:00 PM', location: 'Auditorium B', attendees: 122, color: 'orange', image: image('photo-1475721027785-f74eccf877e2'), description: 'Three alumni founders share the messy, honest version of building something from scratch.' },
  { id: 'e6', title: 'Stargazing Social', category: 'Community', date: 14, time: '8:30 PM', location: 'Observatory Lawn', attendees: 57, color: 'indigo', image: image('photo-1519681393784-d120267933ba'), description: 'A guided look at the night sky, warm cocoa, and a little perspective.' },
  { id: 'e7', title: 'The Sunday Sketchbook', category: 'Community', date: -3, time: '11:00 AM', location: 'Sculpture Garden', attendees: 31, color: 'mint', image: image('photo-1455390582262-044cdead277a'), past: true, description: 'A slow Sunday of drawing, fresh air, and meeting fellow makers.' },
  { id: 'e8', title: 'Founders & Flat Whites', category: 'Career', date: -8, time: '9:30 AM', location: 'West Wing café', attendees: 46, color: 'orange', image: image('photo-1445116572660-236099ec97a0'), past: true, description: 'Coffee and candid conversations with recent alumni building in tech.' },
]

const classesSeed = [
  { id: 'c1', day: 0, start: '09:00', end: '10:00', name: 'Human–Computer Interaction', short: 'HCI', room: 'Design Studio 204', faculty: 'Dr. Mira Shah', color: 'blue' },
  { id: 'c2', day: 0, start: '10:30', end: '11:30', name: 'Data Structures & Algorithms', short: 'DSA', room: 'North Hall 3.12', faculty: 'Prof. Arjun Rao', color: 'violet' },
  { id: 'c3', day: 0, start: '13:00', end: '14:00', name: 'Product Thinking', short: 'PROD', room: 'Innovation Lab', faculty: 'Nina Kapoor', color: 'orange' },
  { id: 'c4', day: 1, start: '09:30', end: '10:30', name: 'Applied Statistics', short: 'STAT', room: 'West Wing 2.08', faculty: 'Dr. Leo Martin', color: 'mint' },
  { id: 'c5', day: 1, start: '11:00', end: '12:00', name: 'Human–Computer Interaction', short: 'HCI', room: 'Design Studio 204', faculty: 'Dr. Mira Shah', color: 'blue' },
  { id: 'c6', day: 1, start: '14:00', end: '15:00', name: 'Creative Writing', short: 'WRITE', room: 'Library Seminar 1', faculty: 'Prof. Isha Menon', color: 'pink' },
  { id: 'c7', day: 2, start: '10:00', end: '11:00', name: 'Data Structures & Algorithms', short: 'DSA', room: 'North Hall 3.12', faculty: 'Prof. Arjun Rao', color: 'violet' },
  { id: 'c8', day: 2, start: '11:30', end: '12:30', name: 'Applied Statistics', short: 'STAT', room: 'West Wing 2.08', faculty: 'Dr. Leo Martin', color: 'mint' },
  { id: 'c9', day: 2, start: '14:00', end: '15:00', name: 'Product Thinking', short: 'PROD', room: 'Innovation Lab', faculty: 'Nina Kapoor', color: 'orange' },
  { id: 'c10', day: 3, start: '09:00', end: '10:00', name: 'Creative Writing', short: 'WRITE', room: 'Library Seminar 1', faculty: 'Prof. Isha Menon', color: 'pink' },
  { id: 'c11', day: 3, start: '11:00', end: '12:00', name: 'Human–Computer Interaction', short: 'HCI', room: 'Design Studio 204', faculty: 'Dr. Mira Shah', color: 'blue' },
  { id: 'c12', day: 3, start: '13:30', end: '14:30', name: 'Applied Statistics', short: 'STAT', room: 'West Wing 2.08', faculty: 'Dr. Leo Martin', color: 'mint' },
  { id: 'c13', day: 4, start: '09:30', end: '10:30', name: 'Data Structures & Algorithms', short: 'DSA', room: 'North Hall 3.12', faculty: 'Prof. Arjun Rao', color: 'violet' },
  { id: 'c14', day: 4, start: '12:00', end: '13:00', name: 'Product Thinking', short: 'PROD', room: 'Innovation Lab', faculty: 'Nina Kapoor', color: 'orange' },
  { id: 'c15', day: 5, start: '10:00', end: '11:00', name: 'Design Lab', short: 'LAB', room: 'Design Studio 204', faculty: 'Dr. Mira Shah', color: 'blue' },
  { id: 'c16', day: 5, start: '11:30', end: '12:30', name: 'Project Studio', short: 'PROJ', room: 'Innovation Lab', faculty: 'Nina Kapoor', color: 'orange' },
]

const lostSeed = [
  { id: 'l1', type: 'Lost', name: 'Silver AirPods case', category: 'Electronics', location: 'Library, 2nd floor', date: 'Today, 9:12 AM', owner: 'Aarav Mehta', contact: 'aarav.m@campus.edu', note: 'Small scratch on the back. Last seen near the quiet study area.', image: image('photo-1606220945770-b5b6c2c55bf1', 700), status: 'Open' },
  { id: 'l2', type: 'Found', name: 'Blue water bottle', category: 'Accessories', location: 'Engineering block', date: 'Today, 8:40 AM', owner: 'Sana Iqbal', contact: 'sana.i@campus.edu', note: 'Found on a bench outside the south entrance.', image: image('photo-1602143407151-7111542de6e8', 700), status: 'Open' },
  { id: 'l3', type: 'Lost', name: 'Canvas tote bag', category: 'Bags', location: 'Student Centre', date: 'Yesterday, 4:25 PM', owner: 'Ishita Rao', contact: 'ishita.r@campus.edu', note: 'Natural canvas with a little green cactus print.', image: image('photo-1590874103328-eac38a683ce7', 700), status: 'Open' },
  { id: 'l4', type: 'Found', name: 'Set of keys', category: 'Accessories', location: 'West Wing café', date: 'Yesterday, 2:10 PM', owner: 'Kabir Das', contact: 'kabir.d@campus.edu', note: 'Three keys on a red woven keychain. Handed in at the café counter.', image: image('photo-1582139329536-e7284fece509', 700), status: 'Open' },
  { id: 'l5', type: 'Lost', name: 'Graph notebook', category: 'Study', location: 'North Hall 3.12', date: 'Mon, 11:15 AM', owner: 'Rohan Patel', contact: 'rohan.p@campus.edu', note: 'Black spiral-bound notebook, first page has my initials.', image: image('photo-1531346878377-a5be20888e57', 700), status: 'Open' },
  { id: 'l6', type: 'Found', name: 'Wireless headphones', category: 'Electronics', location: 'Campus shuttle', date: 'Mon, 9:50 AM', owner: 'Maya Chen', contact: 'maya.c@campus.edu', note: 'Found on the rear seat. Currently with the front desk.', image: image('photo-1505740420928-5e560c06d30e', 700), status: 'Open' },
]

const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const menuDays = [...weekdays, 'Sunday']
const profileSeed = { name: 'Anjali', university: "Siksha 'O' Anusandhan", campus: 'ITER Campus', department: 'Computer Science and Engineering', year: '2nd Year' }
const mealTemplates = [
  { name: 'Breakfast', time: '7:30 – 9:00 AM', color: 'orange', image: 'photo-1601050690597-df0568f70950', options: [['Poha', 'Aloo Paratha', 'Curd', 'Tea'], ['Idli', 'Sambar', 'Coconut Chutney', 'Tea'], ['Upma', 'Coconut Chutney', 'Banana', 'Tea'], ['Masala Dosa', 'Sambar', 'Chutney', 'Tea'], ['Besan Chilla', 'Green Chutney', 'Curd', 'Tea'], ['Puri', 'Aloo Sabzi', 'Jalebi', 'Tea'], ['Vegetable Sandwich', 'Seasonal Fruit', 'Milk', 'Tea']] },
  { name: 'Lunch', time: '12:30 – 2:00 PM', color: 'mint', image: 'photo-1547592180-85f173990554', options: [['Rice', 'Dal', 'Roti', 'Seasonal Vegetable', 'Salad'], ['Steamed Rice', 'Dal Tadka', 'Roti', 'Aloo Gobi', 'Salad'], ['Rice', 'Dal Fry', 'Roti', 'Mixed Vegetables', 'Salad'], ['Rice', 'Dal', 'Roti', 'Bhindi Masala', 'Salad'], ['Rice', 'Dal Makhani', 'Roti', 'Seasonal Vegetable', 'Salad'], ['Vegetable Pulao', 'Raita', 'Dal', 'Papad', 'Salad'], ['Rice', 'Dal Fry', 'Roti', 'Paneer Bhurji', 'Salad']] },
  { name: 'Evening Snacks', time: '4:30 – 5:30 PM', color: 'pink', image: 'photo-1528735602780-2552fd46c7af', options: [['Vegetable Sandwich', 'Tea'], ['Samosa', 'Mint Chutney', 'Tea'], ['Bread Pakora', 'Tomato Chutney', 'Tea'], ['Pav Bhaji', 'Tea'], ['Aloo Tikki', 'Chutney', 'Tea'], ['Veg Cutlet', 'Tomato Sauce', 'Tea'], ['Dhokla', 'Green Chutney', 'Tea']] },
  { name: 'Dinner', time: '7:30 – 9:00 PM', color: 'violet', image: 'photo-1631452180519-c014fe946bc7', options: [['Roti', 'Paneer Curry', 'Rice', 'Dal', 'Salad'], ['Roti', 'Chana Masala', 'Jeera Rice', 'Salad'], ['Roti', 'Matar Paneer', 'Rice', 'Dal', 'Salad'], ['Roti', 'Vegetable Korma', 'Rice', 'Dal', 'Salad'], ['Roti', 'Palak Paneer', 'Rice', 'Dal', 'Salad'], ['Roti', 'Shahi Paneer', 'Rice', 'Dal', 'Salad'], ['Roti', 'Veg Kofta Curry', 'Rice', 'Dal', 'Salad']] },
]
const messMenu = menuDays.map((day, index) => ({
  day: index,
  meals: mealTemplates.map((meal) => ({ name: meal.name, time: meal.time, color: meal.color, image: meal.image, items: meal.options[index] })),
}))
const categories = ['All', 'Culture', 'Workshop', 'Wellness', 'Career', 'Community']
const eventChart = [
  { day: 'Mon', attendance: 82 }, { day: 'Tue', attendance: 91 }, { day: 'Wed', attendance: 76 },
  { day: 'Thu', attendance: 96 }, { day: 'Fri', attendance: 88 }, { day: 'Sat', attendance: 100 },
]
const initialLost = lostSeed.map((item, index) => ({ ...item, createdAt: Date.now() - index * 3600000 }))

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : fallback
    } catch (error) {
      console.error(`Unable to read ${key} from local storage`, error)
      return fallback
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Unable to save ${key} to local storage`, error)
    }
  }, [key, value])
  return [value, setValue]
}

function App() {
  const [classes, setClasses] = useStoredState('cb-classes', classesSeed)
  const [events, setEvents] = useStoredState('cb-events', eventSeed)
  const [registered, setRegistered] = useStoredState('cb-registered', ['e2'])
  const [items, setItems] = useStoredState('cb-lost-items', initialLost)
  const [chatHistory, setChatHistory] = useStoredState('cb-chat', [])
  const [profile, setProfile] = useStoredState('cb-profile', profileSeed)
  const [favoriteMeals, setFavoriteMeals] = useStoredState('cb-favorite-meals', [])
  const [preferences, setPreferences] = useStoredState('cb-preferences', { reminders: true, campusNews: true, emailUpdates: false, darkMode: false })
  const [toast, setToast] = useState(null)
  const [assistantOpen, setAssistantOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('dark-mode', preferences.darkMode)
  }, [preferences.darkMode])
  useEffect(() => {
    if (profile.name !== profileSeed.name || profile.university !== profileSeed.university) setProfile(profileSeed)
  }, [])

  const notify = (message, kind = 'success') => {
    setToast({ message, kind, id: Date.now() })
  }
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])
  const toggleRegistration = (id) => {
    const already = registered.includes(id)
    setRegistered(already ? registered.filter((eventId) => eventId !== id) : [...registered, id])
    notify(already ? 'You’re no longer registered.' : 'You’re on the list! See you there.')
  }
  const addItem = (item) => {
    setItems((current) => [{ ...item, createdAt: Date.now() }, ...current])
    notify(`${item.type} item shared with campus.`)
  }
  const addClass = (entry) => {
    setClasses((current) => [...current, { ...entry, id: `c-${Date.now()}` }])
    notify('Class added to your timetable.')
  }
  const updateClass = (entry) => {
    setClasses((current) => current.map((lesson) => lesson.id === entry.id ? entry : lesson))
    notify('Class details updated.')
  }
  const deleteClass = (id) => {
    setClasses((current) => current.filter((lesson) => lesson.id !== id))
    notify('Class removed from your timetable.')
  }
  const markRecovered = (id) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, status: 'Recovered' } : item))
    notify('Item marked as recovered.')
  }
  return (
    <div className="app-shell">
      <AppLayout
        classes={classes} events={events} items={items} registered={registered} profile={profile} setProfile={setProfile}
        favoriteMeals={favoriteMeals} setFavoriteMeals={setFavoriteMeals}
        onToggleRegistration={toggleRegistration}
        onAddItem={addItem} onAddClass={addClass} onUpdateClass={updateClass}
        onDeleteClass={deleteClass} onMarkRecovered={markRecovered} onToast={notify}
        preferences={preferences} setPreferences={setPreferences}
        onAddEvent={(event) => setEvents((current) => [...current, event])}
        onOpenAssistant={() => setAssistantOpen(true)}
      />
      <AssistantPanel open={assistantOpen} onClose={() => setAssistantOpen(false)} history={chatHistory} setHistory={setChatHistory} classes={classes} events={events} items={items} profile={profile} />
      <AnimatePresence>
        {toast && <Toast key={toast.id} toast={toast} onClose={() => setToast(null)} />}
      </AnimatePresence>
    </div>
  )
}

export default App

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/timetable', label: 'Timetable', icon: CalendarDays },
  { to: '/events', label: 'Campus Events', icon: Compass, badge: '6' },
  { to: '/lost-found', label: 'Lost & Found', icon: Search },
  { to: '/mess-menu', label: 'Mess Menu', icon: Utensils },
  { to: '/skill-swap', label: 'Skill Swap Hub', icon: Users },
  { to: '/notice-board', label: 'Digital Notice Board', icon: Megaphone },
]

function AppLayout(props) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const pageName = navItems.find((item) => item.to === location.pathname)?.label || (location.pathname === '/settings' ? 'Settings' : 'Dashboard')
  const searchResults = useMemo(() => {
    const text = searchValue.toLowerCase().trim()
    if (!text) return []
    return [
      ...props.events.filter((event) => `${event.title} ${event.category}`.toLowerCase().includes(text)).slice(0, 3).map((event) => ({ label: event.title, meta: 'Campus event', to: '/events' })),
      ...props.items.filter((item) => `${item.name} ${item.category} ${item.location}`.toLowerCase().includes(text)).slice(0, 3).map((item) => ({ label: item.name, meta: `Lost & Found · ${item.location}`, to: '/lost-found' })),
      ...props.classes.filter((lesson) => `${lesson.name} ${lesson.room} ${lesson.faculty}`.toLowerCase().includes(text)).slice(0, 2).map((lesson) => ({ label: lesson.name, meta: `Class · ${lesson.room}`, to: '/timetable' })),
    ].slice(0, 5)
  }, [searchValue, props.events, props.items, props.classes])

  return (
    <div className="layout">
      <AnimatePresence>
        {mobileOpen && <motion.button className="mobile-scrim" aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />}
      </AnimatePresence>
      <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobileOpen ? 'sidebar-mobile-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><span className="brand-mark-dot" /><span className="brand-mark-dot" /><span className="brand-mark-dot" /><span className="brand-mark-dot" /></div>
          {!collapsed && <span className="brand-name">campus<span>buddy</span></span>}
          <button className="icon-btn sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}><ChevronLeft size={17} className={collapsed ? 'rotate-180' : ''} /></button>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18} /></button>
        </div>
        {!collapsed && <div className="campus-switcher"><div className="campus-avatar">SOA</div><div className="campus-switcher-copy"><strong>{props.profile.university} – {props.profile.campus}</strong><span>Student workspace</span></div></div>}
        <div className="sidebar-label">{!collapsed && 'YOUR SPACE'}</div>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} title={collapsed ? label : undefined} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
              <span className="nav-icon-wrap"><Icon size={18} strokeWidth={1.8} /></span>
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <div className="sidebar-label">{!collapsed && 'PERSONAL'}</div>
        <NavLink to="/settings" title={collapsed ? 'Settings' : undefined} onClick={() => setMobileOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`}>
          <span className="nav-icon-wrap"><Settings size={18} strokeWidth={1.8} /></span>{!collapsed && <span>Settings</span>}
        </NavLink>
        {!collapsed && <div className="sidebar-spacer" />}
        {!collapsed && <div className="sidebar-promo">
          <div className="promo-orbit orbit-one" /><div className="promo-orbit orbit-two" />
          <div className="promo-icon"><Sparkles size={17} /></div>
          <strong>A little help goes a long way.</strong>
          <span>Ask Buddy anything about campus.</span>
          <button onClick={props.onOpenAssistant}>Meet your AI buddy <ArrowRight size={14} /></button>
        </div>}
        <div className="sidebar-bottom">
          <div className="online-indicator"><span className="online-dot" />{!collapsed && 'Campus is buzzing'}</div>
          <div className="sidebar-version">{!collapsed && <>MADE FOR YOUR EVERYDAY <span>v1.0</span></>}</div>
        </div>
      </aside>

      <main className="main-shell">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-btn mobile-menu" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={20} /></button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{pageName}</strong></div></div>
          <div className="topbar-actions">
            <div className={`global-search ${searchOpen ? 'search-active' : ''}`}>
              <Search size={16} /><input value={searchValue} onFocus={() => setSearchOpen(true)} onChange={(event) => setSearchValue(event.target.value)} onKeyDown={(event) => { if (event.key === 'Escape') { setSearchOpen(false); setSearchValue('') } }} placeholder="Search anything..." aria-label="Search classes, events and items" />
              <kbd>⌘ K</kbd>
              <AnimatePresence>{searchOpen && searchValue && <motion.div className="search-results" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 7 }}>
                {searchResults.length ? searchResults.map((result, index) => <button key={`${result.label}-${index}`} onClick={() => { navigate(result.to); setSearchOpen(false); setSearchValue('') }}><Search size={15} /><span><strong>{result.label}</strong><small>{result.meta}</small></span><ArrowUpRight size={14} /></button>) : <div className="search-empty"><SearchX size={16} />No matches yet. Try another search.</div>}
              </motion.div>}</AnimatePresence>
            </div>
            <div className="profile-menu-wrap">
              <button className="profile-trigger profile-initials" onClick={() => setProfileOpen(!profileOpen)} aria-label="Open Anjali's profile menu"><span>An</span><i className="profile-online" /></button>
              <AnimatePresence>{profileOpen && <motion.div className="profile-dropdown" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                <div className="profile-dropdown-head profile-dropdown-initials"><span className="profile-initial-avatar">An</span><span><strong>{props.profile.name}</strong><small>{props.profile.year} · {props.profile.department}</small></span></div>
                <div className="profile-university-note">{props.profile.university} – {props.profile.campus}</div>
                <NavLink to="/settings" onClick={() => setProfileOpen(false)}><CircleUserRound size={16} />My profile</NavLink>
                <NavLink to="/settings" onClick={() => setProfileOpen(false)}><Settings size={16} />Preferences</NavLink>
                <button onClick={() => { setProfileOpen(false); props.onToast('You’re all caught up. Have a lovely day!') }}><LogOut size={16} />Sign out</button>
              </motion.div>}</AnimatePresence>
            </div>
          </div>
        </header>
        <div className="page-scroll" onClick={() => { if (searchOpen && !searchValue) setSearchOpen(false) }}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<PageMotion><Dashboard {...props} onNavigate={navigate} /></PageMotion>} />
              <Route path="/timetable" element={<PageMotion><Timetable {...props} /></PageMotion>} />
              <Route path="/events" element={<PageMotion><EventsPage {...props} /></PageMotion>} />
              <Route path="/lost-found" element={<PageMotion><LostFound {...props} /></PageMotion>} />
              <Route path="/mess-menu" element={<PageMotion><MessMenuPage favoriteMeals={props.favoriteMeals} setFavoriteMeals={props.setFavoriteMeals} /></PageMotion>} />
              <Route path="/skill-swap" element={<PageMotion><SkillSwapHub profile={props.profile} onToast={props.onToast} /></PageMotion>} />
              <Route path="/notice-board" element={<PageMotion><NoticeBoard profile={props.profile} onToast={props.onToast} /></PageMotion>} />
              <Route path="/settings" element={<PageMotion><SettingsPage onToast={props.onToast} settings={props.preferences} setSettings={props.setPreferences} profile={props.profile} setProfile={props.setProfile} /></PageMotion>} />
              <Route path="*" element={<PageMotion><Dashboard {...props} onNavigate={navigate} /></PageMotion>} />
            </Routes>
          </AnimatePresence>
        </div>
      </main>
      <button className="assistant-fab" onClick={props.onOpenAssistant} aria-label="Open Campus Buddy AI"><span className="fab-sparkle"><Sparkles size={16} /></span><span className="fab-avatar">b</span><span className="fab-label">Ask Buddy</span><span className="fab-online" /></button>
    </div>
  )
}

function PageMotion({ children }) {
  return <motion.div className="page-content" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: 0.24, ease: 'easeOut' }}>{children}</motion.div>
}

function Dashboard({ classes, events, items, registered, favoriteMeals, onToggleRegistration, onNavigate, onOpenAssistant, onToast }) {
  const [clock, setClock] = useState(new Date())
  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 60000)
    return () => window.clearInterval(timer)
  }, [])
  const day = new Date().getDay()
  const dayIndex = day === 0 ? 0 : Math.min(day - 1, 5)
  const todayClasses = classes.filter((lesson) => lesson.day === dayIndex).sort((a, b) => a.start.localeCompare(b.start))
  const upcoming = events.filter((event) => !event.past).slice(0, 3)
  const latestItem = items[0]
  const latestRegistration = events.find((event) => registered.includes(event.id))
  const formattedDate = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(clock)
  const dayName = new Intl.DateTimeFormat('en', { weekday: 'long' }).format(clock).toUpperCase()
  const todayMenu = messMenu[clock.getDay() === 0 ? 6 : clock.getDay() - 1]
  const currentMeal = getCurrentMeal(todayMenu.meals, clock)
  return (
    <div className="dashboard-page">
      <div className="welcome-strip">
        <div className="welcome-copy">
          <div className="eyebrow-light"><span className="eyebrow-dot" /> SOA ITER CAMPUS <span className="welcome-date">{formattedDate}</span></div>
          <h1>Good morning, {profileSeed.name}! <span className="wave">✦</span></h1>
          <p>Your campus day, organized in one place.</p>
          <button className="welcome-cta" onClick={onOpenAssistant}><span><Sparkles size={16} /></span>Chat with Buddy <ArrowRight size={15} /></button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-glow" /><div className="art-ring ring-a" /><div className="art-ring ring-b" />
          <div className="art-orbit orbit-a"><span /></div><div className="art-orbit orbit-b"><span /></div>
          <div className="art-card art-card-top"><Sparkles size={14} /><span>Your day, beautifully organized</span></div>
          <div className="art-main-icon"><div className="art-icon-inner"><GraduationCap size={43} strokeWidth={1.5} /></div><div className="art-star star-one">✦</div><div className="art-star star-two">✳</div></div>
          <div className="art-card art-card-bottom"><span className="art-check"><Check size={12} /></span><span>3 classes · 2 free hours</span></div>
        </div>
        <div className="welcome-grain" />
      </div>

      <div className="dashboard-heading-row">
        <div><h2>Your day, at a glance</h2><p>A good day starts with a little clarity.</p></div>
        <div className="subtle-date"><CalendarDays size={15} />{formattedDate}</div>
      </div>
      <div className="stats-grid">
        <StatCard icon={BookOpen} label="Classes today" value={String(todayClasses.length || 3).padStart(2, '0')} detail="Across 2 buildings" tone="blue" trend="On track" />
        <StatCard icon={UserRoundCheck} label="Attendance" value="92" suffix="%" detail="You’re showing up" tone="mint" trend="+4.2%" up />
        <StatCard icon={CalendarCheck} label="Assignments" value="02" detail="One due tomorrow" tone="orange" trend="View tasks" />
        <StatCard icon={Coffee} label="Free time" value="2.5" suffix="h" detail="A little room to breathe" tone="violet" trend="Nice!" />
      </div>

      <div className="dashboard-main-grid">
        <section className="panel timeline-panel">
          <div className="panel-heading"><div><div className="section-kicker">{dayName} MOOD</div><h3>Today’s timetable</h3></div><button className="text-action" onClick={() => onNavigate('/timetable')}>Full timetable <ArrowRight size={14} /></button></div>
          <div className="timeline-meta"><span><span className="live-dot" /> {todayClasses.length || 3} classes on your schedule</span><span>08:30 AM — 03:00 PM</span></div>
          <MiniTimeline classes={todayClasses} onView={() => onNavigate('/timetable')} />
        </section>
        <section className="panel attendance-panel">
          <div className="panel-heading"><div><div className="section-kicker">YOUR CONSISTENCY</div><h3>Attendance rhythm</h3></div><button className="icon-btn tiny-btn" aria-label="Attendance details" onClick={() => onToast('You’re up 4.2% from last month. Keep your rhythm going!')}><MoreHorizontal size={19} /></button></div>
          <div className="attendance-score"><div><strong>92<span>%</span></strong><div><span className="status-pill status-good"><ArrowUpRight size={12} /> 4.2%</span><small>vs. last month</small></div></div><div className="attendance-ring"><svg viewBox="0 0 100 100"><circle className="ring-track" cx="50" cy="50" r="42" /><circle className="ring-value" cx="50" cy="50" r="42" /></svg><span><Check size={18} /></span></div></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={eventChart} margin={{ top: 8, right: 3, left: -28, bottom: 0 }}><defs><linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7576ff" stopOpacity={0.2} /><stop offset="100%" stopColor="#7576ff" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#eef0f6" strokeDasharray="3 4" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ba2b3', fontSize: 10, fontFamily: 'DM Sans' }} dy={8} /><YAxis hide domain={[60, 105]} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="attendance" stroke="#7475f6" strokeWidth={2.5} fill="url(#attendanceGradient)" activeDot={{ r: 4, stroke: '#fff', strokeWidth: 2 }} /></AreaChart></ResponsiveContainer></div>
          <div className="attendance-foot"><span>Looking good, {profileSeed.name} <span>✦</span></span><span>Last 6 days</span></div>
        </section>
      </div>

      <div className="section-heading-line"><div><div className="section-kicker">THINGS HAPPENING</div><h2>Make room for the good stuff</h2></div><button className="text-action" onClick={() => onNavigate('/events')}>Explore all events <ArrowRight size={14} /></button></div>
      <div className="event-strip">
        {upcoming.map((event) => <EventCard key={event.id} event={event} registered={registered.includes(event.id)} onToggle={() => onToggleRegistration(event.id)} compact />)}
      </div>

      <section className="panel dashboard-mess-widget">
        <div className="mess-widget-art"><img src={image(currentMeal.image, 420)} alt="" /><span className="veg-badge"><i /> VEG MENU</span></div>
        <div className="mess-widget-copy"><div className="section-kicker">A LITTLE SOMETHING FOR YOUR APPETITE</div><h3>On the menu today</h3><div className="mess-widget-current"><span className="mess-current-dot" />{currentMeal.name}<span>·</span>{mealAvailability(currentMeal, clock)}</div><p>{currentMeal.items.slice(0, 4).join(' · ')}</p><small>Demo menu · Please confirm with your hostel mess</small></div>
        <button className="secondary-btn" onClick={() => onNavigate('/mess-menu')}>View Full Menu <ArrowRight size={14} /></button>
      </section>

      <div className="dashboard-bottom-grid">
        <section className="panel quick-panel">
          <div className="panel-heading"><div><div className="section-kicker">MAKE IT HAPPEN</div><h3>Quick actions</h3></div><span className="quick-count">04</span></div>
          <div className="quick-actions">
            <button onClick={() => onNavigate('/lost-found')}><span className="quick-icon quick-blue"><Search size={17} /></span><span><strong>Report an item</strong><small>Lost or found something?</small></span><ArrowUpRight size={15} /></button>
            <button onClick={() => onNavigate('/timetable')}><span className="quick-icon quick-violet"><CalendarDays size={17} /></span><span><strong>View timetable</strong><small>Know what’s coming up</small></span><ArrowUpRight size={15} /></button>
            <button onClick={() => onNavigate('/events')}><span className="quick-icon quick-orange"><PartyPopper size={17} /></span><span><strong>Find your people</strong><small>See what’s on campus</small></span><ArrowUpRight size={15} /></button>
            <button onClick={onOpenAssistant}><span className="quick-icon quick-mint"><Sparkles size={17} /></span><span><strong>Ask Buddy</strong><small>Get a little campus help</small></span><ArrowUpRight size={15} /></button>
          </div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading"><div><div className="section-kicker">AROUND CAMPUS</div><h3>Little campus updates</h3></div><button className="icon-btn tiny-btn" aria-label="Explore campus events" onClick={() => onNavigate('/events')}><MoreHorizontal size={19} /></button></div>
          <div className="activity-list">
            <div className="activity-item"><div className="activity-avatar activity-avatar-blue"><Search size={15} /></div><div className="activity-copy"><strong>{latestItem ? `${latestItem.type} item shared` : 'Something found its way home'}</strong><span>{latestItem ? `${latestItem.name} · ${latestItem.location}` : 'Blue water bottle · Engineering block'}</span></div><span className="activity-time">{latestItem?.date?.startsWith('Today') ? 'now' : '8m'}</span></div>
            <div className="activity-item"><div className="activity-avatar activity-avatar-pink"><Megaphone size={15} /></div><div className="activity-copy"><strong>Library’s keeping the lights on</strong><span>Extended hours through Friday</span></div><span className="activity-time">2h</span></div>
            <div className="activity-item"><div className="activity-avatar activity-avatar-violet"><Users size={15} /></div><div className="activity-copy"><strong>{latestRegistration ? `You’re going to ${latestRegistration.title}` : '64 makers are in the room'}</strong><span>{latestRegistration ? `${latestRegistration.location} · ${dateLabel(latestRegistration.date)}` : 'Build What Matters · Thursday'}</span></div><span className="activity-time">{latestRegistration ? 'you' : '4h'}</span></div>
          </div>
          <button className="activity-footer" onClick={() => onNavigate('/events')}>Explore what’s happening <ArrowRight size={14} /></button>
        </section>
      </div>
      <footer className="page-footer"><span>Made for campus days, big and small.</span><span><span className="footer-heart">♥</span> You’ve got this, {profileSeed.name}.</span></footer>
    </div>
  )
}

function MessMenuPage({ favoriteMeals, setFavoriteMeals }) {
  const [selectedDay, setSelectedDay] = useState(getTodayMenuIndex())
  const [view, setView] = useState('day')
  const [showFavorites, setShowFavorites] = useState(false)
  const selectedMenu = messMenu[selectedDay]
  const meals = showFavorites
    ? selectedMenu.meals.map((meal) => ({ ...meal, items: meal.items.filter((item) => favoriteMeals.includes(mealFavoriteKey(selectedDay, meal.name, item))) })).filter((meal) => meal.items.length)
    : selectedMenu.meals
  const toggleFavorite = (meal, item) => {
    const key = mealFavoriteKey(selectedDay, meal.name, item)
    setFavoriteMeals((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key])
  }
  const currentDate = menuDate(selectedDay)
  return <div className="module-page mess-page">
    <ModuleHeader eyebrow="GOOD FOOD, GOOD DAY" title="What's Cooking Today?" description="Explore today's meals at SOA ITER Campus." action={<div className="mess-date-badge"><CalendarDays size={15} /><span><small>YOUR MENU FOR</small><strong>{new Intl.DateTimeFormat('en', { weekday: 'long', month: 'short', day: 'numeric' }).format(currentDate)}</strong></span></div>} />
    <div className="mess-hero">
      <div className="mess-hero-copy"><div className="mess-hero-label"><span className="mess-pulse" /> ITER MESS · WEEKLY MENU</div><h2>A little comfort,<br /><span>served every day.</span></h2><p>See what’s on the table, plan your day, and save the meals you love.</p><div className="mess-hero-tags"><span><span className="veg-dot" /> Vegetarian menu</span><i /><span>{favoriteMeals.length} saved favourites</span></div></div>
      <div className="mess-hero-art"><div className="mess-art-circle" /><img src={image('photo-1547592180-85f173990554', 560)} alt="A colorful vegetarian meal" /><span className="mess-art-sticker"><Utensils size={16} /> MADE WITH<br />A LITTLE LOVE</span><span className="mess-art-spark">✦</span></div>
      <span className="mess-hero-grain" />
    </div>
    <div className="mess-menu-toolbar">
      <div className="mess-weekday-tabs">{menuDays.map((day, index) => <button key={day} onClick={() => setSelectedDay(index)} className={`${selectedDay === index ? 'mess-day-active' : ''} ${index === getTodayMenuIndex() ? 'mess-day-today' : ''}`}><span>{day.slice(0, 3)}</span><strong>{String(menuDate(index).getDate()).padStart(2, '0')}</strong>{index === getTodayMenuIndex() && <small>TODAY</small>}</button>)}</div>
      <div className="mess-view-actions"><div className="view-switch"><button className={view === 'day' ? 'view-active' : ''} onClick={() => setView('day')}><Clock3 size={14} />Day</button><button className={view === 'week' ? 'view-active' : ''} onClick={() => setView('week')}><CalendarDays size={14} />Week</button></div><button className={`mess-favorites-toggle ${showFavorites ? 'favorites-toggle-active' : ''}`} onClick={() => setShowFavorites(!showFavorites)}><Bookmark size={14} fill={showFavorites ? 'currentColor' : 'none'} />Saved <span>{favoriteMeals.length}</span></button></div>
    </div>
    <div className="mess-selected-heading"><div><div className="section-kicker">{showFavorites ? 'YOUR LITTLE COLLECTION' : 'FRESH FROM THE MESS'}</div><h2>{showFavorites ? 'Meals you’ve saved' : `${menuDays[selectedDay]}, at the table`}</h2></div><span className="mess-demo-note"><CircleHelp size={13} /> Demo menu · Not an official SOA notice</span></div>
    {view === 'day' ? meals.length ? <div className="meal-grid">{meals.map((meal, index) => <MealCard key={`${selectedDay}-${meal.name}`} meal={meal} day={selectedDay} index={index} favorites={favoriteMeals} onToggleFavorite={toggleFavorite} />)}</div> : <EmptyState icon={Bookmark} title="No saved meals for this day yet" body="Tap a bookmark beside any dish to keep it close." action={<button className="secondary-btn" onClick={() => setShowFavorites(false)}>Explore the menu</button>} /> : <div className="weekly-menu-grid">{menuDays.map((day, index) => <motion.button key={day} className={`weekly-menu-day ${index === selectedDay ? 'weekly-day-selected' : ''} ${index === getTodayMenuIndex() ? 'weekly-day-today' : ''}`} onClick={() => { setSelectedDay(index); setShowFavorites(false); setView('day') }} whileHover={{ y: -3 }}><span className="weekly-day-label">{day.slice(0, 3)} <strong>{String(menuDate(index).getDate()).padStart(2, '0')}</strong></span><img src={image(messMenu[index].meals[1].image, 320)} alt="" /><span className="weekly-lunch-label"><i className="veg-dot" /> LUNCH</span><strong className="weekly-meal-preview">{messMenu[index].meals[1].items.slice(0, 3).join(' · ')}</strong><span className="weekly-day-link">See day’s menu <ArrowRight size={12} /></span></motion.button>)}</div>}
    <div className="mess-meal-note"><span className="mess-note-icon"><Sparkles size={16} /></span><span><strong>Good food is better when you share it.</strong><small>Menu details shown here are for demonstration. Please check with your hostel mess for the official daily menu and service timings.</small></span><span className="mess-note-sign">SOA ITER <Heart size={12} fill="currentColor" /></span></div>
  </div>
}

function MealCard({ meal, day, index, favorites, onToggleFavorite }) {
  const now = new Date()
  const availability = mealAvailability(meal, now, day)
  return <motion.section className={`meal-card meal-${meal.color} ${availability === 'Menu unavailable' ? 'meal-unavailable' : ''}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .06 }} whileHover={{ y: -3 }}>
    <div className="meal-card-image"><img src={image(meal.image, 560)} alt={`${meal.name} vegetarian menu`} onError={(event) => { event.currentTarget.style.display = 'none' }} /><span className="meal-image-shade" /><span className="meal-sequence">0{index + 1} <i /> 04</span><span className="meal-veg-pill"><i className="veg-dot" /> VEGETARIAN</span><div className={`meal-status meal-status-${availability === 'Serving now' ? 'live' : availability === 'Menu unavailable' ? 'closed' : 'soon'}`}>{availability === 'Serving now' && <i />}{availability}</div></div>
    <div className="meal-card-content"><div className="meal-card-title-row"><div><div className="section-kicker">{meal.time}</div><h3>{meal.name}</h3></div><span className={`meal-icon-badge meal-icon-${meal.color}`}><Utensils size={16} /></span></div><div className="meal-dish-list">{meal.items.map((item) => {
      const saved = favorites.includes(mealFavoriteKey(day, meal.name, item))
      return <div className="meal-dish" key={item}><span className="veg-dot" /><span>{item}</span><button aria-label={`${saved ? 'Remove' : 'Save'} ${item} ${saved ? 'from' : 'to'} favourite meals`} className={saved ? 'dish-favorite saved' : 'dish-favorite'} onClick={() => onToggleFavorite(meal, item)}><Bookmark size={14} fill={saved ? 'currentColor' : 'none'} /></button></div>
    })}</div><div className="meal-card-bottom"><span><Clock3 size={13} />{meal.time}</span><span><span className="veg-dot" />All vegetarian</span></div></div>
  </motion.section>
}

function getTodayMenuIndex() {
  return (new Date().getDay() + 6) % 7
}

function menuDate(index) {
  const date = new Date()
  date.setDate(date.getDate() - getTodayMenuIndex() + index)
  return date
}

function mealFavoriteKey(day, meal, item) {
  return `${day}:${meal}:${item}`
}

function getCurrentMeal(meals, now) {
  const minute = now.getHours() * 60 + now.getMinutes()
  const intervals = [[450, 540], [750, 840], [990, 1050], [1170, 1260]]
  const current = meals.find((meal, index) => minute >= intervals[index][0] && minute < intervals[index][1])
  return current || meals.find((meal, index) => minute < intervals[index][0]) || meals[meals.length - 1]
}

function mealAvailability(meal, now, menuDay = getTodayMenuIndex()) {
  if (menuDay !== getTodayMenuIndex()) return 'Menu available'
  const index = mealTemplates.findIndex((entry) => entry.name === meal.name)
  const intervals = [[450, 540], [750, 840], [990, 1050], [1170, 1260]]
  const minute = now.getHours() * 60 + now.getMinutes()
  if (minute >= intervals[index][0] && minute < intervals[index][1]) return 'Serving now'
  if (minute < intervals[index][0]) return 'Coming up'
  return 'Menu unavailable'
}

function StatCard({ icon: Icon, label, value, suffix, detail, tone, trend, up }) {
  return <motion.div className="stat-card" whileHover={{ y: -3, transition: { duration: .18 } }}><div className={`stat-icon tone-${tone}`}><Icon size={17} /></div><div className="stat-label">{label}<span className={`stat-trend ${up ? 'trend-up' : ''}`}>{up && <ArrowUpRight size={12} />}{trend}</span></div><div className="stat-value">{value}<span>{suffix}</span></div><div className="stat-detail">{detail}</div><div className={`stat-sparkline spark-${tone}`}><span /><span /><span /><span /><span /><span /><span /></div></motion.div>
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip"><strong>{label}</strong><span>{payload[0].value}% attended</span></div>
}

function MiniTimeline({ classes, onView }) {
  const fallback = [{ id: 'm1', start: '09:00', end: '10:00', name: 'Human–Computer Interaction', room: 'Design Studio 204', faculty: 'Dr. Mira Shah', color: 'blue' }, { id: 'm2', start: '10:30', end: '11:30', name: 'Data Structures & Algorithms', room: 'North Hall 3.12', faculty: 'Prof. Arjun Rao', color: 'violet' }, { id: 'm3', start: '13:00', end: '14:00', name: 'Product Thinking', room: 'Innovation Lab', faculty: 'Nina Kapoor', color: 'orange' }]
  const list = classes.length ? classes.slice(0, 3) : fallback
  return <div className="mini-timeline">{list.map((lesson, index) => <div key={lesson.id} className={`mini-timeline-row ${index === 0 ? 'timeline-current' : ''} ${index > 0 ? 'timeline-later' : ''}`}><div className="timeline-time">{formatTime(lesson.start)}<small>{formatTime(lesson.end)}</small></div><div className={`timeline-marker timeline-${lesson.color}`}><span /></div><div className="timeline-class"><div><strong>{lesson.name}</strong><span><MapPin size={12} />{lesson.room}</span></div><div className="timeline-class-meta">{index === 0 && <span className="now-tag"><span />UP NEXT</span>}<small>{lesson.faculty}</small></div></div></div>)}
    <button className="timeline-more" onClick={onView}><span>See the rest of your week</span><ArrowRight size={14} /></button>
  </div>
}

function formatTime(time) {
  if (!time) return ''
  const [hour, minute] = time.split(':').map(Number)
  const suffix = hour >= 12 ? 'PM' : 'AM'
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${suffix}`
}

function EventCard({ event, registered, onToggle, onDetails, compact = false }) {
  const timeLeft = daysUntil(event.date)
  return <motion.article className={`event-card ${compact ? 'event-card-compact' : ''}`} whileHover={{ y: -4 }} transition={{ duration: .18 }}>
    <div className="event-image-wrap"><img src={event.image} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} /><span className={`event-category category-${event.color}`}>{event.category}</span><button className="event-save" aria-label={registered ? 'Unregister from event' : 'Register for event'} onClick={onToggle}>{registered ? <Check size={16} /> : <Bookmark size={16} />}</button>{event.featured && <span className="featured-pill"><Sparkles size={12} /> FEATURED</span>}</div>
    <div className="event-card-content"><div className="event-date-line"><span><CalendarDays size={13} />{dateLabel(event.date)}</span><span className="event-countdown">{timeLeft === 0 ? 'Today' : `In ${timeLeft} days`}</span></div><h3>{event.title}</h3><div className="event-location"><MapPin size={13} />{event.location}<span>·</span>{event.time}</div>{!compact && <><p className="event-description">{event.description}</p>{onDetails && <button className="event-details-link" onClick={onDetails}>The little details <ArrowRight size={13} /></button>}</>}<div className="event-card-foot"><div className="attendee-faces"><span className="mini-face face-a">A</span><span className="mini-face face-b">M</span><span className="mini-face face-c">R</span><span className="attendee-count">{event.attendees + (registered ? 1 : 0)} going</span></div><button className={`register-btn ${registered ? 'registered-btn' : ''}`} onClick={onToggle}>{registered ? <><Check size={14} /> Going</> : 'Join in'}{!registered && <ArrowRight size={13} />}</button></div></div>
  </motion.article>
}

function daysUntil(offset) {
  return Math.max(0, Number(offset) || 0)
}

function dateLabel(offset) {
  const date = new Date()
  date.setDate(date.getDate() + (Number(offset) || 0))
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(date)
}

function Timetable({ classes, onAddClass, onUpdateClass, onDeleteClass }) {
  const today = new Date().getDay()
  const [selectedDay, setSelectedDay] = useState(today === 0 ? 0 : Math.min(today - 1, 5))
  const [view, setView] = useState('week')
  const [modal, setModal] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const selectedClasses = classes.filter((lesson) => lesson.day === selectedDay).sort((a, b) => a.start.localeCompare(b.start))
  const nowTime = new Date().toTimeString().slice(0, 5)
  const activeLesson = selectedClasses.find((lesson) => isCurrentDay(selectedDay) && lesson.start <= nowTime && lesson.end > nowTime)
  const nextLesson = activeLesson || selectedClasses.find((lesson) => isCurrentDay(selectedDay) && lesson.start > nowTime)
  return <div className="module-page timetable-page">
    <ModuleHeader eyebrow="MAKE TIME FOR WHAT MATTERS" title="Your week, thoughtfully planned." description="A little structure makes room for a lot of living." action={<button className="primary-btn" onClick={() => setModal({ mode: 'add', day: selectedDay })}><Plus size={16} /> Add a class</button>} />
    <div className="timetable-toolbar">
      <div className="weekday-tabs">{weekdays.map((day, index) => <button key={day} onClick={() => setSelectedDay(index)} className={selectedDay === index ? 'weekday-active' : ''}><span>{day.slice(0, 3)}</span><small>{index === (today === 0 ? 0 : Math.min(today - 1, 5)) ? 'TODAY' : weekDate(index)}</small></button>)}</div>
      <div className="view-switch"><button className={view === 'week' ? 'view-active' : ''} onClick={() => setView('week')}><CalendarDays size={14} />Week</button><button className={view === 'day' ? 'view-active' : ''} onClick={() => setView('day')}><Clock3 size={14} />Day</button></div>
    </div>
    {view === 'day' ? <div className="panel day-view-panel">
      <div className="day-view-heading"><div><div className="section-kicker">YOUR FOCUS FOR TODAY</div><h2>{weekdays[selectedDay]} <span>· {selectedClasses.length} {selectedClasses.length === 1 ? 'class' : 'classes'}</span></h2></div><div className="day-nav"><button onClick={() => setSelectedDay((selectedDay + 5) % 6)} aria-label="Previous day"><ChevronLeft size={17} /></button><button onClick={() => setSelectedDay((selectedDay + 1) % 6)} aria-label="Next day"><ChevronRight size={17} /></button></div></div>
      {selectedClasses.length ? <div className="day-timeline">{selectedClasses.map((lesson, index) => <ClassRow key={lesson.id} lesson={lesson} index={index} status={activeLesson?.id === lesson.id ? 'current' : nextLesson?.id === lesson.id ? 'upcoming' : 'past'} onEdit={() => setModal({ mode: 'edit', lesson })} onDelete={() => setConfirmDelete(lesson)} />)}</div> : <EmptyState icon={Coffee} title="A little breathing room" body="No classes on this day. Take the time for something you love." />}
    </div> : <div className="week-grid">
      {weekdays.map((day, index) => {
        const dayClasses = classes.filter((lesson) => lesson.day === index).sort((a, b) => a.start.localeCompare(b.start))
        return <motion.div key={day} className={`week-column ${selectedDay === index ? 'week-column-selected' : ''}`} onClick={() => setSelectedDay(index)} layout>
          <button className={`week-column-head ${index === (today === 0 ? 0 : Math.min(today - 1, 5)) ? 'today-heading' : ''}`} onClick={(event) => { event.stopPropagation(); setSelectedDay(index) }}><span>{day.slice(0, 3)}</span><strong>{weekDate(index)}</strong></button>
          {dayClasses.map((lesson) => <button key={lesson.id} className={`week-class-card class-${lesson.color} ${isCurrentDay(index) && lesson.start <= nowTime && lesson.end > nowTime ? 'week-class-current' : ''}`} onClick={(event) => { event.stopPropagation(); setModal({ mode: 'edit', lesson }) }}><span className="week-class-time">{formatTime(lesson.start)}</span><strong>{lesson.short}</strong><small>{lesson.name}</small><span className="week-room"><MapPin size={10} />{lesson.room}</span>{isCurrentDay(index) && lesson.start <= nowTime && lesson.end > nowTime && <span className="week-progress"><i style={{ width: `${classProgress(lesson)}%` }} /></span>}</button>)}
          {!dayClasses.length && <div className="week-empty"><span>—</span><small>Clear day</small></div>}
          <button className="week-add" onClick={(event) => { event.stopPropagation(); setSelectedDay(index); setModal({ mode: 'add', day: index }) }} aria-label={`Add class on ${day}`}><Plus size={13} /></button>
        </motion.div>
      })}
    </div>}
    <div className="timetable-footer-row"><div className="legend-row"><span><i className="legend-dot legend-blue" />Design</span><span><i className="legend-dot legend-violet" />Computing</span><span><i className="legend-dot legend-orange" />Product</span><span><i className="legend-dot legend-mint" />Statistics</span></div><span className="timetable-note"><Clock size={13} />All times are local campus time</span></div>
    <div className="schedule-note panel"><div className="schedule-note-icon"><Sparkles size={17} /></div><div><strong>Make a little room for yourself, too.</strong><p>You’ve got a few open pockets this week. Perfect for a coffee, a walk, or absolutely nothing.</p></div><span className="free-time-badge">2.5 hrs free <ArrowUpRight size={13} /></span></div>
    <AnimatePresence>{modal && <ClassModal modal={modal} onClose={() => setModal(null)} onSave={(entry) => { modal.mode === 'edit' ? onUpdateClass(entry) : onAddClass(entry); setModal(null) }} />}</AnimatePresence>
    <AnimatePresence>{confirmDelete && <ConfirmModal title="Remove this class?" body={`${confirmDelete.name} will be removed from your weekly schedule.`} confirmLabel="Remove class" onCancel={() => setConfirmDelete(null)} onConfirm={() => { onDeleteClass(confirmDelete.id); setConfirmDelete(null) }} />}</AnimatePresence>
  </div>
}

function ClassRow({ lesson, index, status, onEdit, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <motion.div className="day-class-row" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .06 }}>
    <div className="day-class-time"><strong>{formatTime(lesson.start)}</strong><span>{formatTime(lesson.end)}</span></div>
    <div className={`day-class-accent accent-${lesson.color}`} />
    <div className={`day-class-body class-${lesson.color} ${status === 'current' ? 'day-class-current' : ''}`}><div className="day-class-label"><span>{lesson.short}</span><span className={status === 'current' ? 'class-now-label' : status === 'upcoming' ? 'class-upcoming-label' : ''}>{status === 'current' ? 'IN SESSION' : status === 'upcoming' ? 'UP NEXT' : `${duration(lesson.start, lesson.end)} min`}</span></div><h3>{lesson.name}</h3><div className="day-class-info"><span><MapPin size={13} />{lesson.room}</span><span><UserRound size={13} />{lesson.faculty}</span></div>{status === 'current' && <div className="class-progress-track"><i style={{ width: `${classProgress(lesson)}%` }} /></div>}</div>
    <div className="class-menu-wrap"><button className="icon-btn tiny-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label={`Options for ${lesson.name}`}><MoreHorizontal size={18} /></button><AnimatePresence>{menuOpen && <motion.div className="class-menu" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }}><button onClick={() => { setMenuOpen(false); onEdit() }}><Pencil size={14} />Edit class</button><button className="danger-text" onClick={() => { setMenuOpen(false); onDelete() }}><Trash2 size={14} />Remove</button></motion.div>}</AnimatePresence></div>
  </motion.div>
}

function duration(start, end) {
  const [sh, sm] = start.split(':').map(Number)
  const [eh, em] = end.split(':').map(Number)
  return Math.max(0, (eh * 60 + em) - (sh * 60 + sm))
}

function weekDate(index) {
  const date = new Date()
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7) + index)
  return String(date.getDate()).padStart(2, '0')
}

function isCurrentDay(index) {
  const weekday = new Date().getDay()
  return index === (weekday === 0 ? 0 : Math.min(weekday - 1, 5))
}

function classProgress(lesson) {
  const now = new Date()
  const [startHour, startMinute] = lesson.start.split(':').map(Number)
  const [endHour, endMinute] = lesson.end.split(':').map(Number)
  const start = startHour * 60 + startMinute
  const end = endHour * 60 + endMinute
  const current = now.getHours() * 60 + now.getMinutes()
  return Math.max(0, Math.min(100, ((current - start) / (end - start)) * 100))
}

function ClassModal({ modal, onClose, onSave }) {
  const lesson = modal.lesson || { day: modal.day, start: '09:00', end: '10:00', name: '', short: '', room: '', faculty: '', color: 'blue' }
  const [form, setForm] = useState(lesson)
  const [error, setError] = useState('')
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.room.trim() || !form.faculty.trim()) return setError('Add the subject, classroom, and faculty details.')
    if (form.end <= form.start) return setError('End time needs to be later than start time.')
    onSave({ ...form, short: form.short.trim() || form.name.trim().slice(0, 5).toUpperCase() })
  }
  return <Modal title={modal.mode === 'edit' ? 'Edit class details' : 'Add to your week'} subtitle="A few details and you’re all set." onClose={onClose} icon={CalendarDays}>
    <form className="modal-form" onSubmit={submit}>
      <label>Subject name<input autoFocus value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Human–Computer Interaction" required /></label>
      <div className="form-two-col"><label>Day<select value={form.day} onChange={(e) => update('day', Number(e.target.value))}>{weekdays.map((day, index) => <option value={index} key={day}>{day}</option>)}</select></label><label>Short label<input value={form.short} onChange={(e) => update('short', e.target.value)} placeholder="e.g. HCI" maxLength={8} /></label></div>
      <div className="form-two-col"><label>Starts<input type="time" value={form.start} onChange={(e) => update('start', e.target.value)} required /></label><label>Ends<input type="time" value={form.end} onChange={(e) => update('end', e.target.value)} required /></label></div>
      <label>Classroom<input value={form.room} onChange={(e) => update('room', e.target.value)} placeholder="Building and room" required /></label>
      <label>Faculty<input value={form.faculty} onChange={(e) => update('faculty', e.target.value)} placeholder="Instructor name" required /></label>
      <label>Color<select value={form.color} onChange={(e) => update('color', e.target.value)}><option value="blue">Design blue</option><option value="violet">Computing violet</option><option value="orange">Product orange</option><option value="mint">Statistics mint</option><option value="pink">Writing rose</option></select></label>
      {error && <p className="form-error">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn" type="submit">{modal.mode === 'edit' ? 'Save changes' : 'Add class'} <ArrowRight size={15} /></button></div>
    </form>
  </Modal>
}

function EventsPage({ events, registered, onToggleRegistration, onAddEvent, onToast }) {
  const [category, setCategory] = useState('All')
  const [tab, setTab] = useState('upcoming')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const filtered = useMemo(() => events.filter((event) => {
    const isPast = event.past || Number(event.date) < 0
    const matchesTab = tab === 'past' ? isPast : !isPast
    const matchesCategory = category === 'All' || event.category === category
    const matchesQuery = `${event.title} ${event.category} ${event.location} ${event.description}`.toLowerCase().includes(query.toLowerCase())
    return matchesTab && matchesCategory && matchesQuery
  }), [events, tab, category, query])
  const featured = events.find((event) => event.featured && !event.past)
  return <div className="module-page events-page">
    <ModuleHeader eyebrow="YOUR PEOPLE ARE OUT THERE" title="Find your kind of fun." description="Little plans make the best campus memories." action={<button className="secondary-btn suggest-btn" onClick={() => setCreateOpen(true)}><Plus size={15} /> Suggest an event</button>} />
    {featured && tab === 'upcoming' && !query && <div className="featured-event" style={{ backgroundImage: `linear-gradient(90deg, rgba(17, 24, 44, .96) 0%, rgba(17, 24, 44, .8) 44%, rgba(17, 24, 44, .05) 100%), url("${featured.image}")` }}>
      <div className="featured-copy"><div className="featured-eyebrow"><Sparkles size={14} /> THE CAMPUS HIGHLIGHT</div><span className="featured-category">{featured.category} <span>·</span> {dateLabel(featured.date)} at {featured.time}</span><h2>{featured.title}</h2><p>{featured.description}</p><div className="featured-bottom"><button className="featured-cta" onClick={() => setSelected(featured)}>A closer look <ArrowRight size={15} /></button><div className="featured-attendees"><div className="attendee-faces"><span className="mini-face face-a">A</span><span className="mini-face face-b">M</span><span className="mini-face face-c">R</span></div><span>{featured.attendees} people are going</span></div></div></div>
      <div className="featured-sticker"><span>THE<br />BIG ONE</span><Star size={15} fill="currentColor" /></div>
    </div>}
    <div className="event-controls"><div className="event-tabs" role="tablist"><button className={tab === 'upcoming' ? 'tab-active' : ''} onClick={() => setTab('upcoming')}>Coming up <span>{events.filter((event) => !event.past && Number(event.date) >= 0).length}</span></button><button className={tab === 'past' ? 'tab-active' : ''} onClick={() => setTab('past')}>Already happened <span>{events.filter((event) => event.past || Number(event.date) < 0).length}</span></button></div><div className="event-search-wrap"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find your next thing..." aria-label="Search events" />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={14} /></button>}</div></div>
    <div className="category-row"><span className="filter-label"><SlidersHorizontal size={14} /> A FEELING, A FILTER</span>{categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`category-filter ${category === item ? 'category-filter-active' : ''}`}>{item}</button>)}</div>
    <div className="events-results-heading"><div><div className="section-kicker">{tab === 'past' ? 'GOOD MEMORIES' : 'PICK YOUR NEXT ADVENTURE'}</div><h2>{tab === 'past' ? 'The ones we’ve shared' : category === 'All' ? 'Around your campus' : `${category}, around campus`}</h2></div><span>{filtered.length} {filtered.length === 1 ? 'event' : 'events'}</span></div>
    {filtered.length ? <div className="events-grid">{filtered.map((event) => <EventCard key={event.id} event={event} registered={registered.includes(event.id)} onToggle={() => onToggleRegistration(event.id)} onDetails={() => setSelected(event)} />)}</div> : <EmptyState icon={PartyPopper} title="Nothing on this list just yet" body="Try another search or category—or suggest something you’d love to see." action={<button className="secondary-btn" onClick={() => { setCategory('All'); setQuery('') }}>Clear filters</button>} />}
    <div className="event-bottom-note"><span className="note-sparkle"><Sparkles size={15} /></span><span><strong>Good things happen when you show up.</strong><small>Events are curated by your campus community. Bring a friend.</small></span><span className="note-stamp">SEE YOU OUT THERE <Heart size={12} fill="currentColor" /></span></div>
    <AnimatePresence>{selected && <EventDetails event={selected} registered={registered.includes(selected.id)} onToggle={() => onToggleRegistration(selected.id)} onClose={() => setSelected(null)} />}</AnimatePresence>
    <AnimatePresence>{createOpen && <EventSuggestModal onClose={() => setCreateOpen(false)} onSave={(event) => { onAddEvent(event); setCreateOpen(false); onToast('Your event suggestion is live!') }} />}</AnimatePresence>
  </div>
}

function EventDetails({ event, registered, onToggle, onClose }) {
  return <Modal title="A little more about it" subtitle="Your next campus story starts here." onClose={onClose} icon={PartyPopper} wide>
    <div className="event-detail-hero"><img src={event.image} alt="" onError={(e) => { e.currentTarget.style.display = 'none' }} /><span className={`event-category category-${event.color}`}>{event.category}</span></div>
    <h2 className="event-detail-title">{event.title}</h2><p className="event-detail-description">{event.description}</p>
    <div className="event-detail-facts"><span><CalendarDays size={16} /><span><small>WHEN</small><strong>{dateLabel(event.date)} · {event.time}</strong></span></span><span><MapPin size={16} /><span><small>WHERE</small><strong>{event.location}</strong></span></span><span><Users size={16} /><span><small>THE CROWD</small><strong>{event.attendees + Number(registered)} students interested</strong></span></span></div>
    <div className="modal-actions"><button className="secondary-btn" onClick={onClose}>Maybe later</button><button className={`primary-btn ${registered ? 'primary-registered' : ''}`} onClick={onToggle}>{registered ? <><Check size={15} /> You’re going</> : <>Count me in <ArrowRight size={15} /></>}</button></div>
  </Modal>
}

function EventSuggestModal({ onClose, onSave }) {
  const [form, setForm] = useState({ title: '', category: 'Community', location: '', date: 7, time: '5:00 PM', description: '' })
  const [error, setError] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.location.trim() || !form.description.trim()) return setError('Add a title, location, and a short description.')
    onSave({ ...form, id: `e-${Date.now()}`, date: Math.max(0, Number(form.date)), attendees: 1, color: form.category === 'Career' ? 'orange' : form.category === 'Culture' ? 'pink' : 'blue', image: image('photo-1517457373958-b7bdd4587205'), past: false })
  }
  return <Modal title="Bring an idea to campus" subtitle="Suggest a get-together, workshop, or anything in between." onClose={onClose} icon={Sparkles}>
    <form className="modal-form" onSubmit={submit}><label>What should we call it?<input autoFocus value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="A name people will remember" required /></label><div className="form-two-col"><label>Kind of event<select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{categories.slice(1).map((category) => <option key={category}>{category}</option>)}</select></label><label>When (days from today)<input type="number" min="0" max="90" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></label></div><div className="form-two-col"><label>Where<input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Campus spot" required /></label><label>Time<input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} placeholder="5:00 PM" /></label></div><label>What’s the vibe?<textarea rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="A few details to get people excited..." required /></label>{error && <p className="form-error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn">Suggest event <ArrowRight size={15} /></button></div></form>
  </Modal>
}

function LostFound({ items, onAddItem, onMarkRecovered, onToast }) {
  const [tab, setTab] = useState('Lost')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const [location, setLocation] = useState('Everywhere')
  const [sort, setSort] = useState('latest')
  const [addOpen, setAddOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const availableCategories = ['All categories', ...new Set(items.map((item) => item.category))]
  const availableLocations = ['Everywhere', ...new Set(items.map((item) => item.location))]
  const filtered = useMemo(() => items.filter((item) => item.type === tab && item.status !== 'Recovered')
    .filter((item) => category === 'All categories' || item.category === category)
    .filter((item) => location === 'Everywhere' || item.location === location)
    .filter((item) => `${item.name} ${item.note} ${item.location} ${item.owner}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === 'latest' ? b.createdAt - a.createdAt : a.name.localeCompare(b.name)), [items, tab, category, location, query, sort])
  const recoveredCount = items.filter((item) => item.status === 'Recovered').length
  return <div className="module-page lost-page">
    <ModuleHeader eyebrow="A LITTLE KINDNESS GOES A LONG WAY" title={<>Lost something? <span className="title-script">Found your people.</span></>} description="A friendly corner of campus for the things we find—and the things we’re looking for." action={<button className="primary-btn lost-add-btn" onClick={() => setAddOpen(true)}><Plus size={16} /> Report an item</button>} />
    <div className="lost-hero"><div className="lost-hero-copy"><span className="lost-hero-label"><Heart size={13} fill="currentColor" /> THE CAMPUS LOST & FOUND</span><h2>Small things get lost.<br /><span>Good people find them.</span></h2><p>Post what you’ve lost, share what you’ve found. Your campus community has your back.</p><div className="lost-hero-stats"><span><strong>{items.length}</strong> items shared</span><i /><span><strong>{recoveredCount + 24}</strong> reunions so far</span></div></div><div className="lost-hero-art"><div className="lost-art-circle circle-back" /><div className="lost-art-circle circle-front"><Search size={34} /></div><div className="lost-float-card float-key"><Pin size={15} /><span>last seen at<br /><strong>the library</strong></span></div><div className="lost-float-card float-heart"><Heart size={16} fill="currentColor" /></div><div className="lost-art-spark">✳</div><div className="lost-art-spark spark-two">✦</div><span className="lost-art-caption">ONE KIND THING<br />AT A TIME</span></div></div>
    <div className="lost-community-note"><div className="community-avatars"><img src={image('photo-1534528741775-53994a69daeb', 80)} alt="" /><img src={image('photo-1500648767791-00dcc994a43e', 80)} alt="" /><img src={image('photo-1531123897727-8f129e1688ce', 80)} alt="" /><span>+2k</span></div><span><strong>You’re in good company.</strong><small>Students help each other find things every day.</small></span><span className="community-note-mark"><Smile size={17} /> Kindness is a campus superpower.</span></div>
    <div className="lost-section-head"><div className="lost-tabs"><button className={tab === 'Lost' ? 'lost-tab-active lost-tab-lost' : ''} onClick={() => setTab('Lost')}><Search size={15} />Looking for <span>{items.filter((item) => item.type === 'Lost' && item.status !== 'Recovered').length}</span></button><button className={tab === 'Found' ? 'lost-tab-active lost-tab-found' : ''} onClick={() => setTab('Found')}><Heart size={15} />Found on campus <span>{items.filter((item) => item.type === 'Found' && item.status !== 'Recovered').length}</span></button></div><span className="lost-sort-label"><CheckCircle2 size={14} />{recoveredCount + 24} happy reunions</span></div>
    <div className="lost-filters"><div className="lost-search"><Search size={16} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tab === 'Lost' ? 'Try “blue bottle” or “library”...' : 'Search found items...'} aria-label="Search lost and found items" />{query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={14} /></button>}</div><label className="filter-select"><Filter size={14} /><select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">{availableCategories.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label><label className="filter-select location-select"><MapPin size={14} /><select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location">{availableLocations.map((value) => <option key={value}>{value}</option>)}</select><ChevronDown size={13} /></label><label className="filter-select sort-select"><SlidersHorizontal size={14} /><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort items"><option value="latest">Latest first</option><option value="name">Name A–Z</option></select><ChevronDown size={13} /></label></div>
    {filtered.length ? <div className="lost-grid">{filtered.map((item) => <LostItemCard key={item.id} item={item} onClick={() => setSelected(item)} />)}</div> : <EmptyState icon={tab === 'Lost' ? SearchX : Heart} title={query || category !== 'All categories' || location !== 'Everywhere' ? 'No items found this time' : `No ${tab.toLowerCase()} items right now`} body={query || category !== 'All categories' || location !== 'Everywhere' ? 'Try widening your search. The right item might be just around the corner.' : 'Be the first to share something with your campus community.'} action={<button className="primary-btn" onClick={() => setAddOpen(true)}><Plus size={15} /> Share an item</button>} />}
    <div className="lost-footer"><div className="lost-footer-illustration"><Heart size={18} fill="currentColor" /><span>✦</span></div><div><strong>Found something? You’re someone’s favorite person today.</strong><small>It takes less than a minute to post. A small kindness can make someone’s whole week.</small></div><button className="text-action" onClick={() => { setTab('Found'); setAddOpen(true) }}>Post a found item <ArrowRight size={14} /></button></div>
    <AnimatePresence>{addOpen && <LostItemModal initialType={tab} onClose={() => setAddOpen(false)} onSave={(item) => { onAddItem(item); setAddOpen(false) }} />}</AnimatePresence>
    <AnimatePresence>{selected && <LostItemDetails item={selected} onClose={() => setSelected(null)} onContact={() => { window.location.href = `mailto:${selected.contact}?subject=${encodeURIComponent(`About your ${selected.name}`)}`; onToast(`Opening an email to ${selected.owner}.`) }} onRecovered={() => { onMarkRecovered(selected.id); setSelected(null) }} />}</AnimatePresence>
  </div>
}

function LostItemCard({ item, onClick }) {
  return <motion.button className={`lost-item-card ${item.type === 'Found' ? 'found-card' : ''}`} onClick={onClick} whileHover={{ y: -4 }} transition={{ duration: .18 }}>
    <div className="lost-item-image"><img src={item.image} alt={item.name} onError={(e) => { e.currentTarget.style.display = 'none' }} /><span className={`lost-type-tag ${item.type === 'Found' ? 'found-type-tag' : ''}`}>{item.type === 'Lost' ? <><Search size={11} /> LOOKING FOR</> : <><Heart size={11} /> FOUND</>}</span><span className="lost-category-tag">{item.category}</span><span className="lost-image-arrow"><ArrowUpRight size={16} /></span></div>
    <div className="lost-item-copy"><div className="lost-item-date">{item.date}<span className="lost-card-dot" />{item.type === 'Lost' ? 'Last seen' : 'Picked up'}</div><h3>{item.name}</h3><div className="lost-item-location"><MapPin size={13} />{item.location}</div><p>{item.note}</p><div className="lost-card-footer"><div className="item-owner"><img src={image(item.type === 'Lost' ? 'photo-1500648767791-00dcc994a43e' : 'photo-1531123897727-8f129e1688ce', 80)} alt="" /><span><small>SHARED BY</small><strong>{item.owner}</strong></span></div><span className="view-item">Take a look <ArrowRight size={13} /></span></div></div>
  </motion.button>
}

function LostItemModal({ initialType, onClose, onSave }) {
  const [form, setForm] = useState({ type: initialType || 'Lost', name: '', category: 'Electronics', location: '', owner: 'Anjali', contact: '', note: '', image: '' })
  const [error, setError] = useState('')
  const [reading, setReading] = useState(false)
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const previewUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choose an image file to continue.')
    if (file.size > 2 * 1024 * 1024) return setError('Choose an image under 2 MB.')
    setError(''); setReading(true)
    const reader = new FileReader()
    reader.onload = () => { update('image', String(reader.result)); setReading(false) }
    reader.onerror = () => { setReading(false); setError('We couldn’t read that image. Please try another.') }
    reader.readAsDataURL(file)
  }
  const submit = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !form.location.trim() || !form.note.trim()) return setError('Add an item name, location, and a few helpful details.')
    if (form.contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contact)) return setError('Add a valid email address so people can reach you.')
    onSave({ ...form, id: `l-${Date.now()}`, date: `Today, ${new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date())}`, createdAt: Date.now(), image: form.image || image(form.type === 'Lost' ? 'photo-1494438639946-1ebd1d20bf85' : 'photo-1544816155-12df9643f363', 700), status: 'Open' })
  }
  return <Modal title="Add to the community board" subtitle="A few details help the right thing find its way back." onClose={onClose} icon={Heart}>
    <form className="modal-form" onSubmit={submit}>
      <div className="report-type-toggle"><button type="button" className={form.type === 'Lost' ? 'report-type-active' : ''} onClick={() => update('type', 'Lost')}><Search size={15} />I lost something</button><button type="button" className={form.type === 'Found' ? 'report-type-active report-found-active' : ''} onClick={() => update('type', 'Found')}><Heart size={15} />I found something</button></div>
      <label>What are we looking for?<input autoFocus value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="e.g. Silver AirPods case" required /></label>
      <div className="form-two-col"><label>Category<select value={form.category} onChange={(e) => update('category', e.target.value)}>{['Electronics', 'Accessories', 'Bags', 'Study', 'Clothing', 'Other'].map((value) => <option key={value}>{value}</option>)}</select></label><label>Where was it {form.type === 'Lost' ? 'last seen?' : 'found?'}<input value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="Building, room, or area" required /></label></div>
      <label>A few helpful details<textarea rows="3" value={form.note} onChange={(e) => update('note', e.target.value)} placeholder="Color, brand, where you last saw it..." required /></label>
      <div className="image-upload-row">{form.image ? <div className="upload-preview"><img src={form.image} alt="Item preview" /><button type="button" onClick={() => update('image', '')} aria-label="Remove image"><X size={13} /></button></div> : <label className="upload-drop"><input type="file" accept="image/*" onChange={previewUpload} /><ImagePlus size={19} /><span>{reading ? 'Reading your image…' : 'Add a photo'}</span><small>Optional · JPG or PNG · up to 2 MB</small></label>}<div className="upload-note"><Camera size={15} /><span>Photos help items find their people faster. Please don’t include personal or sensitive information.</span></div></div>
      <label>Contact email <span className="optional-label">optional</span><input type="email" value={form.contact} onChange={(e) => update('contact', e.target.value)} placeholder="Add an email if you’d like replies" /></label>
      {error && <p className="form-error">{error}</p>}
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={onClose}>Cancel</button><button className="primary-btn" disabled={reading}>{form.type === 'Lost' ? 'Post lost item' : 'Post found item'} <ArrowRight size={15} /></button></div>
    </form>
  </Modal>
}

function LostItemDetails({ item, onClose, onContact, onRecovered }) {
  return <Modal title={item.type === 'Lost' ? 'Help this find its way home' : 'Let’s find who this belongs to'} subtitle="Your campus community can help make the connection." onClose={onClose} icon={item.type === 'Lost' ? Search : Heart} wide>
    <div className="lost-detail-layout"><img src={item.image} alt={item.name} onError={(e) => { e.currentTarget.style.display = 'none' }} /><div><span className={`lost-type-tag ${item.type === 'Found' ? 'found-type-tag' : ''}`}>{item.type === 'Lost' ? 'LOOKING FOR' : 'FOUND ON CAMPUS'} · {item.category}</span><h2>{item.name}</h2><p>{item.note}</p><div className="lost-detail-fact"><MapPin size={15} /><span><small>{item.type === 'Lost' ? 'LAST SEEN' : 'FOUND AT'}</small><strong>{item.location}</strong></span></div><div className="lost-detail-fact"><Clock3 size={15} /><span><small>SHARED</small><strong>{item.date}</strong></span></div><div className="lost-detail-owner"><img src={image(item.type === 'Lost' ? 'photo-1500648767791-00dcc994a43e' : 'photo-1531123897727-8f129e1688ce', 80)} alt="" /><span><small>SHARED BY</small><strong>{item.owner}</strong></span></div></div></div>
    <div className="modal-actions"><button className="secondary-btn" onClick={onRecovered}><CheckCircle2 size={15} /> Mark as recovered</button><button className="primary-btn" onClick={onContact} disabled={!item.contact}><Mail size={15} />{item.contact ? `Contact ${item.owner.split(' ')[0]}` : 'No contact shared'}</button></div>
  </Modal>
}

function SettingsPage({ onToast, settings, setSettings, profile, setProfile }) {
  const toggle = (key) => setSettings((current) => ({ ...current, [key]: !current[key] }))
  const saveProfile = (event) => {
    event.preventDefault()
    if (!profile.name.trim() || !profile.department.trim()) return onToast('Please add a name and department.', 'error')
    onToast('Your profile is looking good. Changes saved!')
  }
  return <div className="module-page settings-page">
    <ModuleHeader eyebrow="MAKE THIS SPACE YOURS" title="The little details." description="Set things up the way you like. You can always change your mind." />
    <div className="settings-layout">
      <div className="settings-main">
        <section className="settings-card"><div className="settings-card-heading"><div className="settings-card-icon settings-blue"><UserRound size={17} /></div><div><h2>Your profile</h2><p>Your SOA ITER student details.</p></div></div><form className="profile-settings-form" onSubmit={saveProfile}><div className="profile-settings-avatar"><span className="profile-settings-initials">An</span><small>SOA ITER</small></div><div className="profile-fields"><label>Full name<input value={profile.name} readOnly /></label><label>University<input value={profile.university} readOnly /></label><label>Campus<input value={profile.campus} readOnly /></label><label>Department<input value={profile.department} onChange={(e) => setProfile({ ...profile, department: e.target.value })} required /></label><label>Academic year<select value={profile.year} onChange={(e) => setProfile({ ...profile, year: e.target.value })}>{['1st Year', '2nd Year', '3rd Year', '4th Year'].map((year) => <option key={year}>{year}</option>)}</select></label><button className="primary-btn settings-save">Save profile <Check size={14} /></button></div></form></section>
        <section className="settings-card"><div className="settings-card-heading"><div className="settings-card-icon settings-violet"><Bell size={17} /></div><div><h2>Campus notes</h2><p>Just the updates you actually want.</p></div></div><div className="settings-options"><SettingSwitch icon={CalendarCheck} title="Class reminders" body="A nudge before your next class." checked={settings.reminders} onChange={() => toggle('reminders')} /><SettingSwitch icon={Megaphone} title="Campus announcements" body="The things worth knowing around campus." checked={settings.campusNews} onChange={() => toggle('campusNews')} /><SettingSwitch icon={Mail} title="The occasional email" body="A thoughtful weekly digest. No noise." checked={settings.emailUpdates} onChange={() => toggle('emailUpdates')} /></div></section>
      </div>
      <div className="settings-aside">
        <section className="settings-card appearance-card"><div className="settings-card-heading"><div className="settings-card-icon settings-orange"><Sun size={17} /></div><div><h2>A little atmosphere</h2><p>Make it feel like yours.</p></div></div><SettingSwitch icon={settings.darkMode ? Moon : Sun} title="Evening mode" body="A softer look for late-night study." checked={settings.darkMode} onChange={() => toggle('darkMode')} /></section>
        <div className="settings-help-card"><div className="help-shape shape-a" /><div className="help-shape shape-b" /><div className="settings-help-icon"><LifeBuoy size={19} /></div><div className="section-kicker">WE’RE RIGHT HERE</div><h3>Need a hand?</h3><p>Campus life can be a lot. Buddy’s always ready to help you find your way.</p><button onClick={() => onToast('Try the Ask Buddy button in the bottom-right corner!')}>Find a little help <ArrowRight size={14} /></button></div>
        <div className="settings-privacy"><div><CheckCircle2 size={16} /><strong>Your data stays yours.</strong></div><p>Your preferences and reports live on this device. We don’t send your personal information anywhere.</p><span>LOCAL BY DESIGN <span>✦</span></span></div>
      </div>
    </div>
  </div>
}

function SettingSwitch({ icon: Icon, title, body, checked, onChange }) {
  return <div className="setting-switch-row"><div className="setting-switch-icon"><Icon size={15} /></div><div className="setting-switch-copy"><strong>{title}</strong><span>{body}</span></div><button className={`switch ${checked ? 'switch-on' : ''}`} role="switch" aria-checked={checked} aria-label={title} onClick={onChange}><span /></button></div>
}

function AssistantPanel({ open, onClose, history, setHistory, classes, events, items, profile }) {
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const suggestions = ['What is my next class?', 'Show upcoming campus events', 'Where is my classroom?', 'How do I report a lost item?']
  const messages = history.length ? history : [{ id: 'welcome', from: 'buddy', text: `Hey ${profile.name}! I’m your campus sidekick. I can help you find a class, discover what’s happening, or make sense of campus life. What’s on your mind?` }]
  const respond = (text) => {
    const trimmed = text.trim()
    if (!trimmed || typing) return
    const userMessage = { id: `u-${Date.now()}`, from: 'you', text: trimmed }
    setHistory((current) => [...current, userMessage])
    setDraft('')
    setTyping(true)
    window.setTimeout(() => {
      setHistory((current) => [...current, { id: `b-${Date.now()}`, from: 'buddy', text: assistantResponse(trimmed, classes, events, items) }])
      setTyping(false)
    }, 850)
  }
  useEffect(() => {
    if (!open) return
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])
  return <AnimatePresence>{open && <><motion.button className="assistant-backdrop" aria-label="Close assistant" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="assistant-panel" initial={{ opacity: 0, x: 30, scale: .98 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 22, scale: .98 }} transition={{ duration: .24, ease: 'easeOut' }}>
    <div className="assistant-head"><div className="assistant-brand-avatar"><span>b</span><i /></div><div className="assistant-head-copy"><strong>Buddy <span>✦</span></strong><small><span className="online-dot" /> Here for your campus day</small></div><button className="assistant-history-btn" onClick={() => setHistory([])} disabled={!history.length} title="Start a new chat" aria-label="Start a new chat"><Trash2 size={15} /></button><button className="icon-btn assistant-close" aria-label="Close assistant" onClick={onClose}><X size={18} /></button></div>
    <div className="assistant-context"><Sparkles size={14} /><span>Your campus sidekick, powered by your Campus Buddy sample data.</span></div>
    <div className="chat-messages">{messages.map((message, index) => <motion.div key={message.id} className={`chat-message ${message.from === 'you' ? 'chat-you' : 'chat-buddy'}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index === messages.length - 1 ? .04 : 0 }}><div className="chat-avatar">{message.from === 'you' ? <span>A</span> : <span>b</span>}</div><div className="chat-bubble">{message.text}<small>{message.from === 'you' ? 'You' : 'Buddy'} · just now</small></div></motion.div>)}{typing && <div className="chat-message chat-buddy"><div className="chat-avatar"><span>b</span></div><div className="typing-bubble"><i /><i /><i /></div></div>}</div>
    <div className="suggestion-area"><span className="suggestion-caption">A FEW THINGS YOU CAN ASK</span><div className="suggestion-chips">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => respond(suggestion)} disabled={typing}>{suggestion}<ArrowUpRight size={12} /></button>)}</div></div>
    <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); respond(draft) }}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask me anything about campus..." aria-label="Message Buddy" /><button disabled={!draft.trim() || typing} aria-label="Send message"><Send size={16} /></button></form>
    <div className="chat-disclaimer"><span>✦</span> Buddy uses demo campus info. Double-check time-sensitive details.</div>
  </motion.aside></>}</AnimatePresence>
}

function assistantResponse(message, classes, events, items) {
  const text = message.toLowerCase()
  if (text.includes('next class') || text.includes('class') || text.includes('timetable') || text.includes('schedule')) {
    const today = new Date().getDay()
    const day = today === 0 ? 0 : Math.min(today - 1, 5)
    const upcoming = classes.filter((lesson) => lesson.day === day).sort((a, b) => a.start.localeCompare(b.start))
    const lesson = upcoming.find((item) => item.start > new Date().toTimeString().slice(0, 5)) || upcoming[0] || classes[0]
    return lesson ? `Your next class is ${lesson.name} at ${formatTime(lesson.start)} in ${lesson.room}. Your instructor is ${lesson.faculty}. You’ve got this!` : 'Your timetable looks clear for now. Sounds like a lovely time for a coffee break.'
  }
  if (text.includes('event') || text.includes('happening') || text.includes('fun')) {
    const next = events.find((event) => !event.past && Number(event.date) >= 0)
    return next ? `There’s ${next.title} coming up ${Number(next.date) === 0 ? 'today' : `in ${next.date} days`} at ${next.location}. ${next.description} Want to find more? Head over to Campus Events.` : 'I don’t see upcoming events in the demo schedule. Check Campus Events for the latest.'
  }
  if (text.includes('where') || text.includes('classroom') || text.includes('room') || text.includes('location')) {
    const next = classes.find((item) => item.day === (new Date().getDay() === 0 ? 0 : Math.min(new Date().getDay() - 1, 5)))
    return next ? `Your ${next.name} class meets in ${next.room}. Look for the ${next.room.split(' ')[0]} building on the campus map. You can see your full week in Timetable.` : 'Your classrooms are listed in each class card on the Timetable page. Open any class to see its room and instructor.'
  }
  if (text.includes('lost') || text.includes('found') || text.includes('report') || text.includes('item')) {
    return `Head to Lost & Found and tap “Report an item.” Choose whether it’s lost or found, add where it was last seen, and include a photo if you have one. ${items.length ? `There are ${items.filter((item) => item.status !== 'Recovered').length} open reports on campus right now.` : ''} Your post appears right away.`
  }
  if (text.includes('attendance')) return 'You’re at 92% attendance this term—looking great! Your weekly rhythm is on the dashboard. Keep showing up for yourself.'
  if (text.includes('menu') || text.includes('food') || text.includes('mess') || text.includes('lunch') || text.includes('breakfast') || text.includes('dinner')) {
    const menu = messMenu[getTodayMenuIndex()]
    const meal = getCurrentMeal(menu.meals, new Date())
    return `Today’s demonstration ${meal.name.toLowerCase()} menu at SOA ITER includes ${meal.items.join(', ')}. These are sample entries, not an official mess notice. Open Mess Menu to browse the full week and save favourites.`
  }
  return 'I’m still learning the little details of campus life. I can help with your next class, classroom locations, upcoming events, or reporting a lost item. What would you like to know?'
}

function ModuleHeader({ eyebrow, title, description, action }) {
  return <div className="module-header"><div><div className="section-kicker">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="module-header-action">{action}</div>}</div>
}

function EmptyState({ icon: Icon, title, body, action }) {
  return <div className="empty-state"><div className="empty-state-icon"><Icon size={21} /></div><h3>{title}</h3><p>{body}</p>{action && <div>{action}</div>}</div>
}

function Modal({ title, subtitle, icon: Icon = Sparkles, onClose, wide = false, children }) {
  useEffect(() => {
    const handleKey = (event) => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])
  return <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <motion.div className={`modal-card ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ duration: .2 }}>
      <div className="modal-header"><div className="modal-heading-icon"><Icon size={17} /></div><div><h2 id="modal-title">{title}</h2><p>{subtitle}</p></div><button className="icon-btn modal-close" onClick={onClose} aria-label="Close modal"><X size={17} /></button></div>
      <div className="modal-body">{children}</div>
    </motion.div>
  </motion.div>
}

function ConfirmModal({ title, body, confirmLabel, onCancel, onConfirm }) {
  return <Modal title={title} subtitle={body} icon={CircleHelp} onClose={onCancel}><div className="modal-actions"><button className="secondary-btn" onClick={onCancel}>Keep it</button><button className="danger-btn" onClick={onConfirm}><Trash2 size={14} />{confirmLabel}</button></div></Modal>
}

function Toast({ toast, onClose }) {
  return <motion.div className={`toast toast-${toast.kind}`} initial={{ opacity: 0, y: 14, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: .96 }}><span className="toast-icon">{toast.kind === 'error' ? <X size={15} /> : <Check size={15} />}</span>{toast.message}<button aria-label="Dismiss notification" onClick={onClose}><X size={14} /></button></motion.div>
}
