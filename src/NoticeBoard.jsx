import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Archive, ArrowDownToLine, ArrowRight, Bell, BellRing, Bookmark, BriefcaseBusiness,
  CalendarCheck, CalendarClock, CalendarDays, Check, CheckCheck, ChevronDown, ClipboardList,
  Clock3, FileText, Filter, Flag, GraduationCap, ListFilter, LockKeyhole, LogIn, LogOut,
  Megaphone, MoreHorizontal, PartyPopper, Pin, Plus, Presentation, Search, Settings2,
  ShieldCheck, SlidersHorizontal, Sparkles, Sun, Trash2, Upload, UserRound, Users, X,
} from 'lucide-react'
import { supabase, supabaseConfigIncomplete } from './lib/supabase'

const years = ['First Year', 'Second Year', 'Third Year', 'Fourth Year']
const departments = [
  'Computer Science and Engineering',
  'Electrical Engineering',
  'Electronics and Communication Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Computer Applications',
  'Business Administration',
]
const categories = [
  { name: 'Examination Notices', icon: ClipboardList, tone: 'violet' },
  { name: 'Holiday Announcements', icon: Sun, tone: 'orange' },
  { name: 'College Events', icon: PartyPopper, tone: 'pink' },
  { name: 'Assignment Deadlines', icon: CalendarCheck, tone: 'blue' },
  { name: 'Workshops and Seminars', icon: Presentation, tone: 'mint' },
  { name: 'Placement and Internship Updates', icon: BriefcaseBusiness, tone: 'violet' },
  { name: 'General Announcements', icon: Megaphone, tone: 'orange' },
]

function daysFromNow(offset) {
  const date = new Date()
  date.setDate(date.getDate() + offset)
  date.setHours(12, 0, 0, 0)
  return date.toISOString()
}

const sampleNotices = [
  {
    id: 'sample-exam-schedule', title: 'Mid-Semester Examination Schedule',
    summary: 'A sample examination timetable is available for students to review.',
    body: 'Please review the sample mid-semester examination schedule and check your course slots before the listed dates. This demonstration notice is not an official SOA University schedule.',
    category: 'Examination Notices', priority: 'urgent', department: null, academicYear: null,
    authority: 'Sample data · Examination Cell', publishedAt: daysFromNow(-1),
    expiresAt: daysFromNow(14), deadline: daysFromNow(6), instructions: 'Verify examination dates and venues with the official university portal.',
    pinned: true, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-holiday', title: 'Upcoming Campus Holiday',
    summary: 'Sample holiday information for a campus observance day.',
    body: 'This example announcement demonstrates a holiday update. Classes and campus service changes are not verified; consult official SOA channels before making plans.',
    category: 'Holiday Announcements', priority: 'important', department: null, academicYear: null,
    authority: 'Sample data · Campus Administration', publishedAt: daysFromNow(-2),
    expiresAt: daysFromNow(8), deadline: null, instructions: 'Please confirm the official holiday calendar with your department.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-coding-workshop', title: 'Coding Workshop Registration',
    summary: 'A hands-on coding workshop sample with a registration deadline.',
    body: 'Join a demonstration workshop featuring collaborative coding exercises and an introduction to project planning. This is sample content only and is not an official event announcement.',
    category: 'Workshops and Seminars', priority: 'normal', department: 'Computer Science and Engineering', academicYear: null,
    authority: 'Sample data · Student Activities', publishedAt: daysFromNow(-3),
    expiresAt: daysFromNow(10), deadline: daysFromNow(4), instructions: 'The registration link and venue are intentionally omitted from this sample.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-assignment', title: 'Assignment Submission Deadline',
    summary: 'A sample reminder to review coursework submission dates.',
    body: 'Students should review their course portal for accurate assignment instructions and submission windows. Dates in this demonstration notice are examples only.',
    category: 'Assignment Deadlines', priority: 'important', department: 'Computer Science and Engineering', academicYear: 'Second Year',
    authority: 'Sample data · Department Office', publishedAt: daysFromNow(-2),
    expiresAt: daysFromNow(9), deadline: daysFromNow(2), instructions: 'Use the course learning platform for verified submission requirements.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-technical-fest', title: 'Technical Fest: Save the Date',
    summary: 'A sample campus fest notice with a preview of the schedule.',
    body: 'This example notice previews a student technology festival with talks, project showcases and community activities. Details are fictional and not confirmed by SOA University.',
    category: 'College Events', priority: 'normal', department: null, academicYear: null,
    authority: 'Sample data · Student Activities', publishedAt: daysFromNow(-5),
    expiresAt: daysFromNow(18), deadline: null, instructions: 'Watch official campus channels for event confirmation.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-placement', title: 'Internship and Placement Drive',
    summary: 'A sample placement update for eligible students to explore.',
    body: 'A demonstration campus hiring notice. Eligibility, dates, roles and application procedures are examples and must not be treated as official placement information.',
    category: 'Placement and Internship Updates', priority: 'important', department: null, academicYear: 'Third Year',
    authority: 'Sample data · Career Development Cell', publishedAt: daysFromNow(-1),
    expiresAt: daysFromNow(12), deadline: daysFromNow(7), instructions: 'Confirm eligibility and application details directly with the official Career Development Cell.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
  {
    id: 'sample-guest-lecture', title: 'Guest Lecture: Building Responsible Technology',
    summary: 'A sample guest lecture announcement for the campus community.',
    body: 'This sample announcement describes a discussion on responsible technology and product design. Speaker, time and venue are illustrative only.',
    category: 'General Announcements', priority: 'normal', department: null, academicYear: null,
    authority: 'Sample data · Campus Activities', publishedAt: daysFromNow(-8),
    expiresAt: daysFromNow(-1), deadline: null, instructions: 'This example is expired and appears in the archive view.',
    pinned: false, status: 'published', attachments: [], demo: true,
  },
]

function readLocal(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch (error) {
    console.error(`Unable to read ${key} from local storage`, error)
    return fallback
  }
}

function useLocalPreference(key, fallback) {
  const [value, setValue] = useState(() => readLocal(key, fallback))
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error(`Unable to save ${key} to local storage`, error)
    }
  }, [key, value])
  return [value, setValue]
}

function mapNotice(row) {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    body: row.body,
    category: row.category,
    priority: row.priority,
    department: row.department,
    academicYear: row.academic_year,
    authority: row.authority,
    publishedAt: row.published_at,
    expiresAt: row.expires_at,
    deadline: row.deadline,
    instructions: row.instructions,
    pinned: row.pinned,
    status: row.status,
    attachments: row.notice_attachments || [],
  }
}

function dateInputValue(value) {
  if (!value) return ''
  const date = new Date(value)
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  return localDate.toISOString().slice(0, 16)
}

function displayDate(value, options = {}) {
  if (!value) return 'Not specified'
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', ...options }).format(new Date(value))
}

function normalizedYear(value) {
  return ({ '1st Year': 'First Year', '2nd Year': 'Second Year', '3rd Year': 'Third Year', '4th Year': 'Fourth Year' })[value] || value
}

function isExpired(notice) {
  return notice.expiresAt && new Date(notice.expiresAt).getTime() < Date.now()
}

function prettyScope(notice) {
  const scope = [notice.department, notice.academicYear].filter(Boolean)
  return scope.length ? scope.join(' · ') : 'Entire SOA ITER Campus'
}

export default function NoticeBoard({ profile: localProfile, onToast }) {
  const [session, setSession] = useState(null)
  const [authReady, setAuthReady] = useState(!supabase)
  const [authMode, setAuthMode] = useState('signin')
  const [authForm, setAuthForm] = useState({
    email: '', password: '', fullName: localProfile?.name || '',
    department: localProfile?.department || departments[0],
    academicYear: normalizedYear(localProfile?.year) || 'Second Year',
  })
  const [authBusy, setAuthBusy] = useState(false)
  const [dbNotifications, setDbNotifications] = useState([])
  const [error, setError] = useState('')
  const [noticeRows, setNoticeRows] = useState(sampleNotices)
  const [noticeProfile, setNoticeProfile] = useState(null)
  const [role, setRole] = useState('student')
  const [loading, setLoading] = useState(Boolean(supabase))
  const [readIds, setReadIds] = useLocalPreference('cb-notice-demo-reads', [])
  const [bookmarkIds, setBookmarkIds] = useLocalPreference('cb-notice-demo-bookmarks', [])
  const [recentIds, setRecentIds] = useLocalPreference('cb-notice-demo-recents', [])
  const [reminders, setReminders] = useLocalPreference('cb-notice-demo-reminders', [])
  const [notificationReadIds, setNotificationReadIds] = useLocalPreference('cb-notice-demo-notification-reads', [])
  const [view, setView] = useState('feed')
  const [search, setSearch] = useState('')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState({
    category: 'All', department: 'All', year: 'All', priority: 'All',
    from: '', to: '', unread: false, sort: 'newest',
  })
  const [selected, setSelected] = useState(null)
  const [reminderDraft, setReminderDraft] = useState('')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingNotice, setEditingNotice] = useState(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [noticeFiles, setNoticeFiles] = useState([])
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [noticeForm, setNoticeForm] = useState(emptyNoticeForm)
  const demoMode = !supabase
  const isAdmin = role === 'admin'
  const currentProfile = noticeProfile || localProfile || {
    full_name: 'Student', department: departments[0], academic_year: 'Second Year',
  }

  useEffect(() => {
    if (!supabase) {
      setAuthReady(true)
      setLoading(false)
      return undefined
    }
    let active = true
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return
      if (sessionError) setError(sessionError.message)
      setSession(data.session)
      setAuthReady(true)
      if (!data.session) setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setAuthReady(true)
      if (!nextSession) setLoading(false)
    })
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const loadBoard = useCallback(async () => {
    if (!supabase || !session?.user?.id) return
    setLoading(true)
    setError('')
    try {
      const userId = session.user.id
      const [profileResult, roleResult, noticeResult, readResult, bookmarkResult, reminderResult, notificationResult] = await Promise.all([
        supabase.from('notice_profiles').select('user_id,full_name,department,academic_year,campus').eq('user_id', userId).single(),
        supabase.from('notice_user_roles').select('role').eq('user_id', userId).single(),
        supabase.from('notices').select('*, notice_attachments(*)').order('published_at', { ascending: false }),
        supabase.from('notice_reads').select('notice_id,read_at').eq('user_id', userId),
        supabase.from('notice_bookmarks').select('notice_id').eq('user_id', userId),
        supabase.from('notice_reminders').select('id,notice_id,remind_at').eq('user_id', userId).order('remind_at'),
        supabase.from('notifications').select('id,event_type,notice_id,created_at,read_at,notices(title)').eq('user_id', userId).order('created_at', { ascending: false }).limit(25),
      ])
      const failed = [profileResult, roleResult, noticeResult, readResult, bookmarkResult, reminderResult, notificationResult].find((result) => result.error)
      if (failed?.error) throw failed.error
      setNoticeProfile(profileResult.data)
      setRole(roleResult.data.role)
      setNoticeRows(noticeResult.data.map(mapNotice))
      setReadIds(readResult.data.map((row) => row.notice_id))
      setRecentIds(readResult.data.slice().sort((a, b) => new Date(b.read_at) - new Date(a.read_at)).map((row) => row.notice_id).slice(0, 20))
      setBookmarkIds(bookmarkResult.data.map((row) => row.notice_id))
      setReminders(reminderResult.data)
      setDbNotifications(notificationResult.data.map((row) => ({
        id: row.id, noticeId: row.notice_id, title: row.notices?.title || 'Campus notice',
        type: row.event_type, createdAt: row.created_at, readAt: row.read_at,
      })))
    } catch (loadError) {
      setError(`Unable to load notices: ${loadError.message}`)
    } finally {
      setLoading(false)
    }
  }, [session, setReadIds, setBookmarkIds, setRecentIds, setReminders])
  useEffect(() => {
    if (session?.user?.id) loadBoard()
  }, [session, loadBoard])

  const visibleNotices = useMemo(() => {
    const isArchive = view === 'archive'
    const isDrafts = view === 'manage' && isAdmin
    const userDepartment = currentProfile.department
    const userYear = normalizedYear(currentProfile.academic_year || currentProfile.year)
    return noticeRows.filter((notice) => {
      const expired = isExpired(notice) || notice.status === 'archived'
      if (isDrafts) {
        if (notice.status !== 'draft') return false
      } else if (isArchive) {
        if (!expired || notice.status === 'draft') return false
      } else if (expired || notice.status !== 'published') return false
      if (!demoMode && !isAdmin && notice.department && notice.department !== userDepartment) return false
      if (!demoMode && !isAdmin && notice.academicYear && notice.academicYear !== userYear) return false
      if (view === 'saved' && !bookmarkIds.includes(notice.id)) return false
      if (view === 'recent' && !recentIds.includes(notice.id)) return false
      if (view === 'reminders' && !reminders.some((reminder) => reminder.noticeId === notice.id || reminder.notice_id === notice.id)) return false
      if (filters.category !== 'All' && notice.category !== filters.category) return false
      if (filters.department !== 'All' && notice.department !== filters.department) return false
      if (filters.year !== 'All' && notice.academicYear !== filters.year) return false
      if (filters.priority !== 'All' && notice.priority !== filters.priority) return false
      if (filters.unread && readIds.includes(notice.id)) return false
      if (filters.from && new Date(notice.publishedAt) < new Date(`${filters.from}T00:00:00`)) return false
      if (filters.to && new Date(notice.publishedAt) > new Date(`${filters.to}T23:59:59`)) return false
      const query = search.trim().toLowerCase()
      if (query && !`${notice.title} ${notice.summary} ${notice.body} ${notice.category} ${notice.authority}`.toLowerCase().includes(query)) return false
      return true
    }).sort((a, b) => {
      if (view === 'recent') return recentIds.indexOf(a.id) - recentIds.indexOf(b.id)
      if (isDrafts || isArchive) return new Date(b.publishedAt) - new Date(a.publishedAt)
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1
      if (filters.sort === 'oldest') return new Date(a.publishedAt) - new Date(b.publishedAt)
      if (filters.sort === 'priority') {
        const priority = { urgent: 0, important: 1, normal: 2 }
        return priority[a.priority] - priority[b.priority] || new Date(b.publishedAt) - new Date(a.publishedAt)
      }
      return new Date(b.publishedAt) - new Date(a.publishedAt)
    })
  }, [noticeRows, view, isAdmin, demoMode, currentProfile, bookmarkIds, recentIds, reminders, filters, readIds, search])

  const activeNotices = noticeRows.filter((notice) => notice.status === 'published' && !isExpired(notice))
  const unreadCount = activeNotices.filter((notice) => !readIds.includes(notice.id)).length
  const importantCount = activeNotices.filter((notice) => notice.priority !== 'normal').length
  const deadlineCount = activeNotices.filter((notice) => notice.deadline && new Date(notice.deadline) >= new Date() && new Date(notice.deadline) < new Date(Date.now() + 7 * 86400000)).length
  const categoriesForView = categories.map((category) => ({
    ...category,
    count: activeNotices.filter((notice) => notice.category === category.name).length,
  }))
  const demoNotifications = activeNotices.filter((notice) => notice.priority !== 'normal' || ['Examination Notices', 'Assignment Deadlines', 'Placement and Internship Updates'].includes(notice.category))
    .map((notice) => ({ id: `demo-${notice.id}`, noticeId: notice.id, title: notice.title, type: notice.priority !== 'normal' ? 'important_notice' : 'relevant_notice', createdAt: notice.publishedAt, readAt: notificationReadIds.includes(`demo-${notice.id}`) ? notice.publishedAt : null }))
  const notifications = demoMode ? demoNotifications : dbNotifications
  const unreadAlerts = notifications.filter((notification) => !notification.readAt).length
  const pendingReminders = reminders.filter((reminder) => new Date(reminder.remindAt || reminder.remind_at) > new Date())
  const activeFilterCount = Object.entries(filters).filter(([key, value]) => key !== 'sort' && key !== 'unread' && value && value !== 'All').length + Number(filters.unread)

  const saveReadState = async (noticeId, isRead) => {
    const next = isRead ? [...new Set([...readIds, noticeId])] : readIds.filter((id) => id !== noticeId)
    if (!demoMode) {
      const result = isRead
        ? await supabase.from('notice_reads').upsert({ user_id: session.user.id, notice_id: noticeId, read_at: new Date().toISOString() }, { onConflict: 'user_id,notice_id' })
        : await supabase.from('notice_reads').delete().eq('user_id', session.user.id).eq('notice_id', noticeId)
      if (result.error) return setError(`Unable to update read status: ${result.error.message}`)
    }
    setReadIds(next)
  }

  const saveBookmarkState = async (noticeId, isSaved) => {
    const next = isSaved ? [...new Set([...bookmarkIds, noticeId])] : bookmarkIds.filter((id) => id !== noticeId)
    if (!demoMode) {
      const result = isSaved
        ? await supabase.from('notice_bookmarks').upsert({ user_id: session.user.id, notice_id: noticeId }, { onConflict: 'user_id,notice_id' })
        : await supabase.from('notice_bookmarks').delete().eq('user_id', session.user.id).eq('notice_id', noticeId)
      if (result.error) return setError(`Unable to update saved notices: ${result.error.message}`)
    }
    setBookmarkIds(next)
  }

  const openNotice = (notice) => {
    setSelected(notice)
    setReminderDraft('')
    setRecentIds([notice.id, ...recentIds.filter((id) => id !== notice.id)].slice(0, 20))
    if (!readIds.includes(notice.id)) saveReadState(notice.id, true)
  }

  const markAllRead = async () => {
    const unread = activeNotices.filter((notice) => !readIds.includes(notice.id))
    if (!demoMode && unread.length) {
      const rows = unread.map((notice) => ({ user_id: session.user.id, notice_id: notice.id, read_at: new Date().toISOString() }))
      const result = await supabase.from('notice_reads').upsert(rows, { onConflict: 'user_id,notice_id' })
      if (result.error) return setError(`Unable to mark notices as read: ${result.error.message}`)
    }
    setReadIds([...new Set([...readIds, ...unread.map((notice) => notice.id)])])
  }

  const markAlertRead = async (notification) => {
    if (demoMode) {
      setNotificationReadIds([...new Set([...notificationReadIds, notification.id])])
      return
    }
    const result = await supabase.from('notifications').update({ read_at: new Date().toISOString() }).eq('id', notification.id)
    if (result.error) return setError(`Unable to update alert: ${result.error.message}`)
    setDbNotifications((current) => current.map((item) => item.id === notification.id ? { ...item, readAt: new Date().toISOString() } : item))
  }

  const createReminder = async () => {
    if (!selected || !reminderDraft) return
    const remindAt = new Date(reminderDraft).toISOString()
    if (new Date(remindAt) <= new Date()) return setError('Choose a reminder time in the future.')
    if (!demoMode) {
      const result = await supabase.from('notice_reminders').upsert({
        user_id: session.user.id, notice_id: selected.id, remind_at: remindAt,
      }, { onConflict: 'user_id,notice_id' }).select('id,notice_id,remind_at').single()
      if (result.error) return setError(`Unable to save reminder: ${result.error.message}`)
      setReminders((current) => [...current.filter((item) => item.notice_id !== selected.id), result.data])
    } else {
      setReminders((current) => [...current.filter((item) => item.noticeId !== selected.id), {
        id: `reminder-${selected.id}`, noticeId: selected.id, remindAt,
      }])
    }
    setReminderDraft('')
    setError('')
    onToast?.('Your personal notice reminder is saved.')
  }

  const removeReminder = async (reminder) => {
    const noticeId = reminder.noticeId || reminder.notice_id
    if (!demoMode) {
      const result = await supabase.from('notice_reminders').delete().eq('id', reminder.id).eq('user_id', session.user.id)
      if (result.error) return setError(`Unable to remove reminder: ${result.error.message}`)
    }
    setReminders((current) => current.filter((item) => item.id !== reminder.id && (item.noticeId || item.notice_id) !== noticeId))
  }

  const signOut = async () => {
    const { error: signOutError } = await supabase.auth.signOut()
    if (signOutError) setError(`Unable to sign out: ${signOutError.message}`)
    else {
      setSession(null)
      setNoticeProfile(null)
      setNoticeRows([])
    }
  }

  const submitAuth = async (event) => {
    event.preventDefault()
    setAuthBusy(true)
    setError('')
    try {
      if (authMode === 'signup') {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: authForm.email.trim(),
          password: authForm.password,
          options: {
            data: {
              full_name: authForm.fullName.trim(),
              department: authForm.department,
              academic_year: authForm.academicYear,
            },
          },
        })
        if (signUpError) throw signUpError
        if (!data.session) setError('Account created. Confirm your email, then sign in to continue.')
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: authForm.email.trim(), password: authForm.password,
        })
        if (signInError) throw signInError
      }
    } catch (authError) {
      setError(authError.message || 'Authentication failed.')
    } finally {
      setAuthBusy(false)
    }
  }

  const openNoticeEditor = (notice = null) => {
    setEditingNotice(notice)
    setNoticeFiles([])
    setNoticeForm(notice ? {
      title: notice.title,
      summary: notice.summary,
      body: notice.body,
      category: notice.category,
      priority: notice.priority,
      department: notice.department || '',
      academicYear: notice.academicYear || '',
      authority: notice.authority,
      publishedAt: dateInputValue(notice.publishedAt),
      expiresAt: dateInputValue(notice.expiresAt),
      deadline: dateInputValue(notice.deadline),
      instructions: notice.instructions || '',
      pinned: notice.pinned,
      status: notice.status,
    } : emptyNoticeForm())
    setEditorOpen(true)
    setError('')
  }

  const saveNotice = async (event, publish = false) => {
    event.preventDefault()
    if (!isAdmin || demoMode) return setError('Only authenticated administrators can publish notices.')
    if (noticeForm.title.trim().length < 5 || noticeForm.title.trim().length > 180) return setError('Notice titles must be between 5 and 180 characters.')
    if (noticeForm.summary.trim().length < 10 || noticeForm.summary.trim().length > 320) return setError('Short descriptions must be between 10 and 320 characters.')
    if (!noticeForm.body.trim() || !noticeForm.authority.trim()) return setError('Add the complete announcement and publishing authority before saving.')
    if (noticeForm.expiresAt && noticeForm.publishedAt && new Date(noticeForm.expiresAt) <= new Date(noticeForm.publishedAt)) {
      return setError('Expiry must be later than the publication date.')
    }
    if (noticeForm.deadline && noticeForm.expiresAt && new Date(noticeForm.deadline) > new Date(noticeForm.expiresAt)) {
      return setError('The deadline cannot be later than the notice expiry.')
    }
    const allowedExtensions = /\.(pdf|doc|docx|odt|rtf)$/i
    const invalidFile = noticeFiles.find((file) => !allowedExtensions.test(file.name) || file.size > 10485760)
    if (invalidFile) return setError(`${invalidFile.name} is not a supported document or exceeds the 10 MB limit.`)
    setError('')
    const status = publish ? 'published' : noticeForm.status
    const row = {
      title: noticeForm.title.trim(),
      summary: noticeForm.summary.trim(),
      body: noticeForm.body.trim(),
      category: noticeForm.category,
      priority: noticeForm.priority,
      department: noticeForm.department || null,
      academic_year: noticeForm.academicYear || null,
      authority: noticeForm.authority.trim(),
      published_by: session.user.id,
      published_at: noticeForm.publishedAt ? new Date(noticeForm.publishedAt).toISOString() : new Date().toISOString(),
      expires_at: noticeForm.expiresAt ? new Date(noticeForm.expiresAt).toISOString() : null,
      deadline: noticeForm.deadline ? new Date(noticeForm.deadline).toISOString() : null,
      instructions: noticeForm.instructions.trim() || null,
      pinned: noticeForm.pinned,
      status,
      updated_at: new Date().toISOString(),
    }
    try {
      let savedNotice
      if (editingNotice) {
        const result = await supabase.from('notices').update(row).eq('id', editingNotice.id).select().single()
        if (result.error) throw result.error
        savedNotice = result.data
      } else {
        const result = await supabase.from('notices').insert(row).select().single()
        if (result.error) throw result.error
        savedNotice = result.data
      }
      for (const file of noticeFiles) {
        const safeName = file.name.replace(/[^\w.-]+/g, '-')
        const storagePath = `${savedNotice.id}/${crypto.randomUUID()}-${safeName}`
        const uploadResult = await supabase.storage.from('notice-attachments').upload(storagePath, file, {
          contentType: file.type || 'application/octet-stream',
          upsert: false,
        })
        if (uploadResult.error) throw new Error(`Notice saved, but ${file.name} could not be uploaded: ${uploadResult.error.message}`)
        const metadataResult = await supabase.from('notice_attachments').insert({
          notice_id: savedNotice.id,
          storage_path: storagePath,
          file_name: file.name,
          mime_type: file.type || 'application/octet-stream',
          file_size: file.size,
        })
        if (metadataResult.error) throw new Error(`Notice saved, but attachment details could not be saved: ${metadataResult.error.message}`)
      }
      setEditorOpen(false)
      onToast?.(publish ? 'Notice published to the targeted campus feed.' : status === 'draft' ? 'Draft saved.' : 'Notice updated.')
      await loadBoard()
    } catch (saveError) {
      setError(saveError.message || 'Unable to save the notice.')
    }
  }

  const deleteNotice = async () => {
    if (!confirmDelete || !isAdmin) return
    const attachments = confirmDelete.attachments || []
    const result = await supabase.from('notices').delete().eq('id', confirmDelete.id)
    if (result.error) return setError(`Unable to delete notice: ${result.error.message}`)
    setConfirmDelete(null)
    await loadBoard()
    if (attachments.length) {
      const cleanup = await supabase.storage.from('notice-attachments').remove(attachments.map((item) => item.storage_path))
      if (cleanup.error) setError(`Notice deleted, but attachment cleanup failed: ${cleanup.error.message}`)
    }
    onToast?.('Notice deleted.')
  }

  const togglePin = async (notice) => {
    const result = await supabase.from('notices').update({ pinned: !notice.pinned }).eq('id', notice.id)
    if (result.error) return setError(`Unable to update pinned status: ${result.error.message}`)
    await loadBoard()
  }

  const archiveExpired = async () => {
    const result = await supabase.from('notices')
      .update({ status: 'archived' })
      .eq('status', 'published')
      .lt('expires_at', new Date().toISOString())
    if (result.error) return setError(`Unable to archive expired notices: ${result.error.message}`)
    onToast?.('Expired notices have been archived.')
    await loadBoard()
  }

  const downloadAttachment = async (attachment) => {
    if (demoMode) return setError('Sample notices do not include downloadable attachments.')
    const { data, error: downloadError } = await supabase.storage.from('notice-attachments').createSignedUrl(attachment.storage_path, 60)
    if (downloadError) return setError(`Unable to download attachment: ${downloadError.message}`)
    const link = document.createElement('a')
    link.href = data.signedUrl
    link.download = attachment.file_name
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  if (supabaseConfigIncomplete) return <SetupRequired />
  if (supabase && !authReady) return <BoardLoading />
  if (supabase && !session) return <AuthGate
    mode={authMode}
    setMode={setAuthMode}
    form={authForm}
    setForm={setAuthForm}
    busy={authBusy}
    error={error}
    onSubmit={submitAuth}
  />
  if (loading) return <BoardLoading />

  return (
    <div className="module-page notice-board-page">
      <header className="notice-board-header">
        <div>
          <div className="notice-eyebrow"><span className="notice-eyebrow-dot" /> SOA ITER CAMPUS · DIGITAL NOTICE BOARD</div>
          <h1>Campus Notice Board</h1>
          <p>Everything important happening at SOA ITER, all in one place.</p>
        </div>
        <div className="notice-header-actions">
          {!demoMode && <div className={`notice-role-pill ${isAdmin ? 'notice-role-admin' : ''}`}><ShieldCheck size={14} />{isAdmin ? 'Administrator' : 'Student'}</div>}
          <div className="notice-alert-wrap">
            <button className="notice-alert-button" onClick={() => setNotificationOpen((open) => !open)} aria-label={`Open announcements, ${unreadAlerts} unread`}>
              {unreadAlerts ? <BellRing size={18} /> : <Bell size={18} />}
              {unreadAlerts > 0 && <span>{unreadAlerts}</span>}
            </button>
            <AnimatePresence>{notificationOpen && <motion.div className="notice-alert-popover" initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 7 }}>
              <div className="notice-alert-heading"><strong>Announcement alerts</strong><button onClick={() => setNotificationOpen(false)} aria-label="Close alerts"><X size={15} /></button></div>
              {notifications.length ? notifications.slice(0, 6).map((notification) => <button key={notification.id} className={`notice-alert-item ${notification.readAt ? '' : 'notice-alert-unread'}`} onClick={() => { const target = noticeRows.find((notice) => notice.id === notification.noticeId); if (target) openNotice(target); markAlertRead(notification); setNotificationOpen(false) }}>
                <span className="notice-alert-dot" /><span><strong>{notification.title}</strong><small>{notificationLabel(notification.type)} · {displayDate(notification.createdAt, { timeStyle: 'short' })}</small></span>
              </button>) : <div className="notice-alert-empty">No announcement alerts right now.</div>}
            </motion.div>}</AnimatePresence>
          </div>
          {!demoMode && <button className="notice-signout" onClick={signOut}><LogOut size={15} />Sign out</button>}
        </div>
      </header>

      <div className={`notice-mode-banner ${demoMode ? 'notice-demo-banner' : 'notice-live-banner'}`}>
        {demoMode ? <Sparkles size={15} /> : <ShieldCheck size={15} />}
        <span>{demoMode
          ? 'DEMONSTRATION DATA · These sample announcements are not verified official SOA notices. Reading status, bookmarks and personal reminders stay in this browser.'
          : `Connected to Supabase · Signed in as ${currentProfile.full_name || session.user.email}. Official notices are filtered for ${currentProfile.department}, ${currentProfile.academic_year}.`}
        </span>
        {demoMode && <a href="/SUPABASE_SETUP.md" target="_blank" rel="noreferrer">Connect Supabase <ArrowRight size={13} /></a>}
      </div>

      {error && <div className="notice-error" role="alert"><X size={15} />{error}<button onClick={() => setError('')} aria-label="Dismiss error"><X size={14} /></button></div>}

      <section className="notice-stats-grid" aria-label="Notice board summary">
        <NoticeStat icon={FileText} label="Total Notices" value={activeNotices.length} tone="blue" detail="Currently active" />
        <NoticeStat icon={MailIcon} label="Unread Notices" value={unreadCount} tone="violet" detail="For your account" />
        <NoticeStat icon={Flag} label="Important Notices" value={importantCount} tone="orange" detail="Urgent or important" />
        <NoticeStat icon={CalendarClock} label="Upcoming Deadlines" value={deadlineCount} tone="mint" detail="Due in the next 7 days" />
      </section>

      {activeNotices.some((notice) => notice.pinned || notice.priority === 'urgent') && view === 'feed' && (
        <section className="notice-featured-section">
          <div className="notice-section-title"><div><span className="notice-section-kicker">DON'T MISS THIS</span><h2>Featured announcements</h2></div><Pin size={17} /></div>
          <div className="notice-featured-grid">
            {activeNotices.filter((notice) => notice.pinned || notice.priority === 'urgent').sort((a, b) => Number(b.pinned) - Number(a.pinned)).slice(0, 2).map((notice) => <FeaturedNotice key={notice.id} notice={notice} onOpen={openNotice} />)}
          </div>
        </section>
      )}

      <section className="notice-category-section">
        <div className="notice-section-title"><div><span className="notice-section-kicker">FIND WHAT YOU NEED</span><h2>Browse by category</h2></div><button className="notice-text-button" onClick={() => setFilters({ ...filters, category: 'All' })}>All categories <ArrowRight size={14} /></button></div>
        <div className="notice-category-grid">
          {categoriesForView.map(({ name, icon: Icon, tone, count }) => <button key={name} onClick={() => { setFilters({ ...filters, category: filters.category === name ? 'All' : name }); setView('feed') }} className={`notice-category-card ${filters.category === name ? 'notice-category-selected' : ''}`}>
            <span className={`notice-category-icon notice-tone-${tone}`}><Icon size={17} /></span><span className="notice-category-copy"><strong>{name}</strong><small>{count} {count === 1 ? 'notice' : 'notices'}</small></span><ChevronDown size={14} className="notice-category-arrow" />
          </button>)}
        </div>
      </section>

      <section className="notice-feed-section">
        <div className="notice-section-title notice-feed-title">
          <div><span className="notice-section-kicker">{viewLabel(view, isAdmin)}</span><h2>{viewHeading(view, isAdmin)}</h2></div>
          <div className="notice-feed-actions">
            {!demoMode && isAdmin && <><button className="notice-secondary-button" onClick={archiveExpired}><Archive size={15} />Archive expired</button><button className="notice-primary-button" onClick={() => openNoticeEditor()}><Plus size={16} />Create notice</button></>}
            {isAdmin && <button className="notice-secondary-button" onClick={() => setView(view === 'manage' ? 'feed' : 'manage')}><Settings2 size={15} />{view === 'manage' ? 'Student feed' : 'Manage drafts'}</button>}
            <button className="notice-icon-action" onClick={() => setNotificationOpen((open) => !open)} aria-label="Open announcement alerts"><Bell size={16} /></button>
          </div>
        </div>

        <div className="notice-board-tabs" role="tablist" aria-label="Notice lists">
          {[
            ['feed', 'All notices', FileText],
            ['unread', 'Unread', MailIcon],
            ['recent', 'Recently viewed', Clock3],
            ['saved', 'Saved', Bookmark],
            ['reminders', 'Reminders', CalendarClock],
            ['archive', 'Archive', Archive],
          ].map(([key, label, Icon]) => <button role="tab" aria-selected={view === key} key={key} className={view === key ? 'notice-tab-active' : ''} onClick={() => { setView(key); if (key === 'unread') setFilters({ ...filters, unread: true }); else setFilters({ ...filters, unread: false }) }}>
            <Icon size={15} />{label}{key === 'unread' && unreadCount > 0 && <span>{unreadCount}</span>}{key === 'saved' && bookmarkIds.length > 0 && <span>{bookmarkIds.length}</span>}{key === 'reminders' && pendingReminders.length > 0 && <span>{pendingReminders.length}</span>}
          </button>)}
        </div>

        {view === 'reminders' && <ReminderSummary reminders={pendingReminders} notices={noticeRows} onOpen={(notice) => openNotice(notice)} onRemove={removeReminder} />}

        <div className="notice-toolbar">
          <label className="notice-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, keyword or authority..." aria-label="Search notices" />{search && <button onClick={() => setSearch('')} aria-label="Clear search"><X size={14} /></button>}</label>
          <button className={`notice-filter-toggle ${filtersOpen ? 'notice-filter-active' : ''}`} onClick={() => setFiltersOpen((open) => !open)}><SlidersHorizontal size={15} />Filters{activeFilterCount > 0 && <span>{activeFilterCount}</span>}<ChevronDown size={14} /></button>
          <label className="notice-sort"><ListFilter size={15} /><select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value })} aria-label="Sort notices"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="priority">Highest priority</option></select></label>
          {view === 'feed' && unreadCount > 0 && <button className="notice-mark-all" onClick={markAllRead}><CheckCheck size={15} />Mark all read</button>}
        </div>

        <AnimatePresence initial={false}>{filtersOpen && <motion.div className="notice-filter-panel" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
          <label>Category<select value={filters.category} onChange={(event) => setFilters({ ...filters, category: event.target.value })}><option>All</option>{categories.map((category) => <option key={category.name}>{category.name}</option>)}</select></label>
          <label>Department<select value={filters.department} onChange={(event) => setFilters({ ...filters, department: event.target.value })}><option>All</option>{departments.map((department) => <option key={department}>{department}</option>)}</select></label>
          <label>Academic year<select value={filters.year} onChange={(event) => setFilters({ ...filters, year: event.target.value })}><option>All</option>{years.map((year) => <option key={year}>{year}</option>)}</select></label>
          <label>Priority<select value={filters.priority} onChange={(event) => setFilters({ ...filters, priority: event.target.value })}><option value="All">All</option><option value="urgent">Urgent</option><option value="important">Important</option><option value="normal">Normal</option></select></label>
          <label>Published after<input type="date" value={filters.from} onChange={(event) => setFilters({ ...filters, from: event.target.value })} /></label>
          <label>Published before<input type="date" value={filters.to} onChange={(event) => setFilters({ ...filters, to: event.target.value })} /></label>
          <label className="notice-unread-filter"><input type="checkbox" checked={filters.unread} onChange={(event) => setFilters({ ...filters, unread: event.target.checked })} />Unread only</label>
          {activeFilterCount > 0 && <button className="notice-clear-filters" onClick={() => setFilters({ ...filters, category: 'All', department: 'All', year: 'All', priority: 'All', from: '', to: '', unread: false })}>Clear filters</button>}
        </motion.div>}</AnimatePresence>

        {view === 'manage' && isAdmin && <div className="notice-admin-info"><ShieldCheck size={16} /> Drafts and published notices are database-authorized. Student accounts cannot publish or change official announcements.</div>}

        {visibleNotices.length ? <div className="notice-list">
          {visibleNotices.map((notice) => <NoticeCard key={notice.id} notice={notice} isRead={readIds.includes(notice.id)} isBookmarked={bookmarkIds.includes(notice.id)} isAdmin={isAdmin && !demoMode} onOpen={openNotice} onRead={() => saveReadState(notice.id, !readIds.includes(notice.id))} onBookmark={() => saveBookmarkState(notice.id, !bookmarkIds.includes(notice.id))} onEdit={() => openNoticeEditor(notice)} onDelete={() => setConfirmDelete(notice)} onTogglePin={() => togglePin(notice)} />)}
        </div> : <div className="notice-empty"><div><Search size={22} /></div><h3>{emptyHeading(view)}</h3><p>{emptyDescription(view, search)}</p>{search || activeFilterCount > 0 ? <button className="notice-secondary-button" onClick={() => { setSearch(''); setFilters({ ...filters, category: 'All', department: 'All', year: 'All', priority: 'All', from: '', to: '', unread: false }) }}>Clear search and filters</button> : null}</div>}
      </section>

      <footer className="notice-disclaimer"><LockKeyhole size={14} /><span>{demoMode ? 'Demonstration only: sample posts, authorities and dates are fictional examples, not official SOA University notices.' : 'Only authorized campus administrators can publish notices. Student actions are private to the signed-in account.'}</span></footer>

      <AnimatePresence>
        {selected && <NoticeDetails notice={selected} isRead={readIds.includes(selected.id)} isBookmarked={bookmarkIds.includes(selected.id)} reminderDraft={reminderDraft} setReminderDraft={setReminderDraft} onRead={() => saveReadState(selected.id, !readIds.includes(selected.id))} onBookmark={() => saveBookmarkState(selected.id, !bookmarkIds.includes(selected.id))} onReminder={createReminder} onDownload={downloadAttachment} onClose={() => setSelected(null)} />}
        {editorOpen && isAdmin && !demoMode && <NoticeEditor form={noticeForm} setForm={setNoticeForm} files={noticeFiles} setFiles={setNoticeFiles} editing={editingNotice} onClose={() => setEditorOpen(false)} onSave={saveNotice} error={error} />}
        {confirmDelete && <DeleteNoticeDialog notice={confirmDelete} onCancel={() => setConfirmDelete(null)} onConfirm={deleteNotice} />}
      </AnimatePresence>
    </div>
  )

}

function emptyNoticeForm() {
  return {
    title: '', summary: '', body: '', category: 'General Announcements',
    priority: 'normal', department: '', academicYear: '', authority: '',
    publishedAt: dateInputValue(new Date().toISOString()), expiresAt: '',
    deadline: '', instructions: '', pinned: false, status: 'draft',
  }
}

function notificationLabel(type) {
  return ({
    important_notice: 'Important notice',
    relevant_notice: 'Department announcement',
    examination: 'Examination update',
    deadline_approaching: 'Deadline approaching',
    placement: 'Placement update',
  })[type] || 'Campus announcement'
}

function viewLabel(view, isAdmin) {
  if (view === 'recent') return 'YOUR READING HISTORY'
  if (view === 'archive') return 'PAST CAMPUS UPDATES'
  if (view === 'saved') return 'YOUR BOOKMARKS'
  if (view === 'reminders') return 'YOUR PERSONAL REMINDERS'
  if (view === 'unread') return 'CATCH UP ON THESE'
  if (view === 'manage' && isAdmin) return 'ADMINISTRATION'
  return 'LATEST FROM CAMPUS'
}

function viewHeading(view, isAdmin) {
  if (view === 'recent') return 'Recently viewed'
  if (view === 'archive') return 'Notice archive'
  if (view === 'saved') return 'Saved notices'
  if (view === 'reminders') return 'Upcoming reminders'
  if (view === 'unread') return 'Unread notices'
  if (view === 'manage' && isAdmin) return 'Manage notices'
  return 'Notice feed'
}

function emptyHeading(view) {
  if (view === 'recent') return 'No recently viewed notices'
  return ({
    archive: 'No archived notices',
    saved: 'No saved notices yet',
    reminders: 'No reminders set',
    unread: 'You’re all caught up',
    manage: 'No drafts to manage',
  })[view] || 'No notices found'
}

function emptyDescription(view, search) {
  if (search) return 'Try a different search or clear some filters to find what you’re looking for.'
  if (view === 'saved') return 'Bookmark announcements you want to come back to.'
  if (view === 'recent') return 'Notices you open will appear here for quick reference.'
  if (view === 'reminders') return 'Open a notice and set a personal deadline reminder.'
  if (view === 'archive') return 'Expired announcements will appear here for future reference.'
  if (view === 'unread') return 'All relevant announcements have been read.'
  return 'There are no announcements matching these filters right now.'
}

function NoticeStat({ icon: Icon, label, value, tone, detail }) {
  return <article className="notice-stat-card"><span className={`notice-stat-icon notice-tone-${tone}`}><Icon size={18} /></span><span className="notice-stat-label">{label}</span><strong>{value}</strong><small>{detail}</small></article>
}

function FeaturedNotice({ notice, onOpen }) {
  return <button className={`notice-featured-card notice-featured-${notice.priority}`} onClick={() => onOpen(notice)}>
    <span className="notice-featured-top"><span className={`notice-priority notice-priority-${notice.priority}`}>{notice.priority}</span><span className="notice-featured-pin"><Pin size={14} fill="currentColor" />Pinned</span></span>
    <span className="notice-featured-category">{notice.category}</span><strong>{notice.title}</strong><span className="notice-featured-summary">{notice.summary}</span>
    <span className="notice-featured-footer"><span>{notice.authority}</span><span>{displayDate(notice.publishedAt)} <ArrowRight size={14} /></span></span>
  </button>
}

function NoticeCard({ notice, isRead, isBookmarked, isAdmin, onOpen, onRead, onBookmark, onEdit, onDelete, onTogglePin }) {
  const category = categories.find((item) => item.name === notice.category) || categories[categories.length - 1]
  const CategoryIcon = category.icon
  const expired = isExpired(notice) || notice.status === 'archived'
  return <article className={`notice-card ${notice.priority !== 'normal' ? `notice-card-${notice.priority}` : ''} ${!isRead ? 'notice-card-unread' : ''} ${expired ? 'notice-card-archived' : ''}`}>
    <button className="notice-card-main" onClick={() => onOpen(notice)}>
      <span className={`notice-card-category-icon notice-tone-${category.tone}`}><CategoryIcon size={17} /></span>
      <span className="notice-card-content">
        <span className="notice-card-topline"><span className={`notice-category-badge notice-badge-${category.tone}`}>{notice.category}</span><span className={`notice-priority notice-priority-${notice.priority}`}>{notice.priority}</span>{!isRead && <span className="notice-unread-mark"><i />Unread</span>}{notice.demo && <span className="notice-sample-pill">Sample</span>}</span>
        <strong className="notice-card-title">{notice.title}</strong>
        <span className="notice-card-summary">{notice.summary}</span>
        <span className="notice-card-meta"><span><UserRound size={13} />{notice.authority}</span><span><Clock3 size={13} />{displayDate(notice.publishedAt, { timeStyle: 'short' })}</span><span><Users size={13} />{prettyScope(notice)}</span>{notice.attachments?.length > 0 && <span><FileText size={13} />{notice.attachments.length} attachment{notice.attachments.length > 1 ? 's' : ''}</span>}</span>
        {notice.deadline && <span className={`notice-deadline-chip ${new Date(notice.deadline) < new Date(Date.now() + 3 * 86400000) ? 'notice-deadline-soon' : ''}`}><CalendarDays size={13} />Deadline {displayDate(notice.deadline)}</span>}
      </span>
    </button>
    <div className="notice-card-actions">
      {isAdmin && <button className="notice-action-icon" onClick={onTogglePin} aria-label={notice.pinned ? 'Unpin notice' : 'Pin notice'} title={notice.pinned ? 'Unpin notice' : 'Pin notice'}><Pin size={16} fill={notice.pinned ? 'currentColor' : 'none'} /></button>}
      <button className={`notice-action-icon ${isBookmarked ? 'notice-action-saved' : ''}`} onClick={onBookmark} aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark notice'} title={isBookmarked ? 'Remove bookmark' : 'Bookmark notice'}><Bookmark size={17} fill={isBookmarked ? 'currentColor' : 'none'} /></button>
      <button className="notice-action-icon" onClick={onRead} aria-label={isRead ? 'Mark as unread' : 'Mark as read'} title={isRead ? 'Mark as unread' : 'Mark as read'}>{isRead ? <MailIcon size={17} /> : <Check size={17} />}</button>
      {isAdmin && <button className="notice-action-icon" onClick={onEdit} aria-label="Edit notice" title="Edit notice"><MoreHorizontal size={17} /></button>}
      {isAdmin && <button className="notice-action-icon notice-action-delete" onClick={onDelete} aria-label="Delete notice" title="Delete notice"><Trash2 size={16} /></button>}
    </div>
  </article>
}

function NoticeDetails({ notice, isRead, isBookmarked, reminderDraft, setReminderDraft, onRead, onBookmark, onReminder, onDownload, onClose }) {
  const category = categories.find((item) => item.name === notice.category) || categories[categories.length - 1]
  const CategoryIcon = category.icon
  return <motion.div className="notice-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.section className="notice-detail-modal" role="dialog" aria-modal="true" aria-labelledby="notice-detail-title" initial={{ opacity: 0, y: 18, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .985 }}>
      <div className="notice-detail-heading"><span className={`notice-card-category-icon notice-tone-${category.tone}`}><CategoryIcon size={18} /></span><span><small>ANNOUNCEMENT DETAILS</small><strong>{notice.authority}</strong></span><button className="notice-action-icon" onClick={onClose} aria-label="Close notice details"><X size={18} /></button></div>
      <div className="notice-detail-scroll">
        <div className="notice-card-topline"><span className={`notice-category-badge notice-badge-${category.tone}`}>{notice.category}</span><span className={`notice-priority notice-priority-${notice.priority}`}>{notice.priority}</span>{notice.demo && <span className="notice-sample-pill">Sample data</span>}</div>
        <h2 id="notice-detail-title">{notice.title}</h2><p className="notice-detail-summary">{notice.summary}</p>
        <div className="notice-detail-meta"><span><Clock3 size={15} />Published {displayDate(notice.publishedAt, { dateStyle: 'full', timeStyle: 'short' })}</span><span><Users size={15} />{prettyScope(notice)}</span></div>
        <div className="notice-detail-body">{notice.body}</div>
        {notice.deadline && <div className="notice-detail-deadline"><CalendarClock size={17} /><span><small>IMPORTANT DEADLINE</small><strong>{displayDate(notice.deadline, { dateStyle: 'full', timeStyle: 'short' })}</strong></span></div>}
        {notice.instructions && <div className="notice-instructions"><strong>Additional instructions</strong><p>{notice.instructions}</p></div>}
        <section className="notice-attachments"><div><h3>Attachments</h3><p>Official documents shared with this notice.</p></div>
          {notice.attachments?.length ? notice.attachments.map((attachment) => <button key={attachment.id} className="notice-attachment-row" onClick={() => onDownload(attachment)}><span><FileText size={18} /></span><strong>{attachment.file_name}</strong><small>{formatBytes(attachment.file_size)}</small><ArrowDownToLine size={17} /></button>) : <div className="notice-no-attachments"><FileText size={17} /><span>No PDF or document attachments are available for this notice.</span></div>}
        </section>
        <section className="notice-reminder-box"><div><span className="notice-reminder-icon"><CalendarClock size={17} /></span><span><strong>Set a personal reminder</strong><small>Only you can see your reminder.</small></span></div><div className="notice-reminder-controls"><input type="datetime-local" value={reminderDraft} onChange={(event) => setReminderDraft(event.target.value)} aria-label="Reminder date and time" /><button onClick={onReminder} disabled={!reminderDraft}>Set reminder</button></div></section>
      </div>
      <div className="notice-detail-actions"><button className="notice-secondary-button" onClick={onRead}>{isRead ? <MailIcon size={15} /> : <Check size={15} />}{isRead ? 'Mark unread' : 'Mark read'}</button><button className="notice-primary-button" onClick={onBookmark}><Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />{isBookmarked ? 'Saved' : 'Save notice'}</button></div>
    </motion.section>
  </motion.div>
}

function NoticeEditor({ form, setForm, files, setFiles, editing, onClose, onSave, error }) {
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event) => onSave(event, true)
  const saveDraft = (event) => onSave(event, false)
  return <motion.div className="notice-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <motion.section className="notice-editor-modal" role="dialog" aria-modal="true" aria-labelledby="notice-editor-title" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
      <div className="notice-editor-heading"><span><small>ADMIN CONSOLE</small><h2 id="notice-editor-title">{editing ? 'Edit announcement' : 'Create announcement'}</h2></span><button className="notice-action-icon" onClick={onClose} aria-label="Close editor"><X size={18} /></button></div>
      <form className="notice-editor-form" onSubmit={submit}>
        <label>Notice title<input required minLength="5" maxLength="180" value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="e.g. Mid-Semester Examination Schedule" /></label>
        <label>Short description<textarea required minLength="10" maxLength="320" rows="2" value={form.summary} onChange={(event) => update('summary', event.target.value)} placeholder="A short overview for the notice feed" /></label>
        <label>Full announcement<textarea required rows="5" value={form.body} onChange={(event) => update('body', event.target.value)} placeholder="Write the complete announcement and context" /></label>
        <div className="notice-editor-grid">
          <label>Category<select value={form.category} onChange={(event) => update('category', event.target.value)}>{categories.map((category) => <option key={category.name}>{category.name}</option>)}</select></label>
          <label>Priority<select value={form.priority} onChange={(event) => update('priority', event.target.value)}><option value="normal">Normal</option><option value="important">Important</option><option value="urgent">Urgent</option></select></label>
          <label>Department visibility<select value={form.department} onChange={(event) => update('department', event.target.value)}><option value="">Entire SOA ITER Campus</option>{departments.map((department) => <option key={department}>{department}</option>)}</select></label>
          <label>Academic year visibility<select value={form.academicYear} onChange={(event) => update('academicYear', event.target.value)}><option value="">All academic years</option>{years.map((year) => <option key={year}>{year}</option>)}</select></label>
          <label>Publishing authority<input required value={form.authority} onChange={(event) => update('authority', event.target.value)} placeholder="Department office or campus authority" /></label>
          <label>Publication date<input type="datetime-local" required value={form.publishedAt} onChange={(event) => update('publishedAt', event.target.value)} /></label>
          <label>Expiry date<input type="datetime-local" value={form.expiresAt} onChange={(event) => update('expiresAt', event.target.value)} /></label>
          <label>Deadline<input type="datetime-local" value={form.deadline} onChange={(event) => update('deadline', event.target.value)} /></label>
        </div>
        <label>Additional instructions<textarea rows="2" value={form.instructions} onChange={(event) => update('instructions', event.target.value)} placeholder="Optional instructions for students" /></label>
        <label className="notice-upload-field"><span><Upload size={17} /><span><strong>Attach PDF or document</strong><small>PDF, DOC, DOCX, ODT or RTF · Up to 10 MB per file</small></span></span><input type="file" accept=".pdf,.doc,.docx,.odt,.rtf,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.oasis.opendocument.text,application/rtf" multiple onChange={(event) => setFiles([...event.target.files])} /></label>
        {files.length > 0 && <div className="notice-selected-files">{files.map((file) => <span key={`${file.name}-${file.size}`}><FileText size={14} />{file.name}<button type="button" onClick={() => setFiles(files.filter((item) => item !== file))} aria-label={`Remove ${file.name}`}><X size={13} /></button></span>)}</div>}
        <label className="notice-pinned-check"><input type="checkbox" checked={form.pinned} onChange={(event) => update('pinned', event.target.checked)} />Pin this notice above the regular feed</label>
        {error && <p className="notice-form-error">{error}</p>}
        <div className="notice-editor-actions"><button type="button" className="notice-secondary-button" onClick={onClose}>Cancel</button><button type="button" className="notice-secondary-button" onClick={saveDraft}>{editing ? 'Save changes' : 'Save draft'}</button><button className="notice-primary-button"><Megaphone size={15} />{editing ? 'Publish changes' : 'Publish notice'}</button></div>
      </form>
    </motion.section>
  </motion.div>
}

function DeleteNoticeDialog({ notice, onCancel, onConfirm }) {
  return <motion.div className="notice-modal-backdrop notice-confirm-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <motion.section className="notice-delete-dialog" role="alertdialog" aria-modal="true" aria-labelledby="delete-notice-title" initial={{ opacity: 0, y: 12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }}>
      <span className="notice-delete-icon"><Trash2 size={20} /></span><h2 id="delete-notice-title">Delete this notice?</h2><p><strong>{notice.title}</strong> and its associated metadata will be permanently removed. This action cannot be undone.</p>
      <div className="notice-editor-actions"><button className="notice-secondary-button" onClick={onCancel}>Keep notice</button><button className="notice-danger-button" onClick={onConfirm}><Trash2 size={15} />Delete notice</button></div>
    </motion.section>
  </motion.div>
}

function ReminderSummary({ reminders, notices, onOpen, onRemove }) {
  if (!reminders.length) return null
  return <div className="notice-reminders-list">{reminders.map((reminder) => {
    const notice = notices.find((item) => item.id === (reminder.noticeId || reminder.notice_id))
    if (!notice) return null
    return <article key={reminder.id}><span className="notice-reminder-icon"><CalendarClock size={16} /></span><button onClick={() => onOpen(notice)}><strong>{notice.title}</strong><small>Reminder · {displayDate(reminder.remindAt || reminder.remind_at, { dateStyle: 'medium', timeStyle: 'short' })}</small></button><button className="notice-action-icon" onClick={() => onRemove(reminder)} aria-label={`Remove reminder for ${notice.title}`}><X size={15} /></button></article>
  })}</div>
}

function AuthGate({ mode, setMode, form, setForm, busy, error, onSubmit }) {
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const signup = mode === 'signup'
  return <div className="notice-auth-page">
    <div className="notice-auth-card">
      <span className="notice-auth-mark"><Megaphone size={22} /></span><div className="notice-eyebrow">SOA ITER CAMPUS</div><h1>{signup ? 'Join the campus notice board' : 'Welcome back'}</h1><p>{signup ? 'Create a student account to see announcements for your campus profile.' : 'Sign in to see notices relevant to your SOA ITER profile.'}</p>
      <form onSubmit={onSubmit}>
        {signup && <><label>Full name<input required value={form.fullName} onChange={(event) => update('fullName', event.target.value)} autoComplete="name" /></label><label>Department<select value={form.department} onChange={(event) => update('department', event.target.value)}>{departments.map((department) => <option key={department}>{department}</option>)}</select></label><label>Academic year<select value={form.academicYear} onChange={(event) => update('academicYear', event.target.value)}>{years.map((year) => <option key={year}>{year}</option>)}</select></label></>}
        <label>Email<input type="email" required value={form.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" /></label>
        <label>Password<input type="password" minLength="8" required value={form.password} onChange={(event) => update('password', event.target.value)} autoComplete={signup ? 'new-password' : 'current-password'} /></label>
        {error && <p className="notice-form-error" role="alert">{error}</p>}
        <button className="notice-primary-button" disabled={busy}>{signup ? <Plus size={16} /> : <LogIn size={16} />}{busy ? 'Please wait…' : signup ? 'Create student account' : 'Sign in'}</button>
      </form>
      <button className="notice-auth-switch" onClick={() => setMode(signup ? 'signin' : 'signup')}>{signup ? 'Already have a student account? Sign in' : 'New to the board? Create a student account'}</button>
      <small className="notice-auth-security"><LockKeyhole size={13} />Administrator access is granted separately by campus IT. Student sign-up never creates admin access.</small>
    </div>
  </div>
}

function SetupRequired() {
  return <div className="notice-setup-required"><span><Settings2 size={20} /></span><h1>Finish connecting Supabase</h1><p>Only one Supabase environment variable is set. Add both <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to the local <code>.env</code> file, or remove the partial setting to use sample-data mode.</p><a href="/SUPABASE_SETUP.md" target="_blank" rel="noreferrer">Open Supabase setup guide <ArrowRight size={15} /></a></div>
}

function BoardLoading() {
  return <div className="notice-loading"><span /><span /><span /><p>Loading campus announcements…</p></div>
}

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

function MailIcon(props) {
  return <FileText {...props} />
}

