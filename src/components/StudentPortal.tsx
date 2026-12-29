import { useEffect, useState, type FormEvent } from 'react'
import {
  Award,
  BookOpen,
  CalendarCheck,
  Download,
  FileText,
  Lock,
  LogOut,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

interface ExamReportRow {
  id: string
  test_title: string
  subject: string
  marks_obtained: number
  max_marks: number
  exam_date: string
  remarks: string
}

interface AttendanceRow {
  id: string
  class_date: string
  schedule_slot: string
  subject: string
  status: 'Present' | 'Absent' | 'Late'
  note: string
}

interface StudentDocRow {
  id: string
  title: string
  description: string
  file_name: string
  file_path: string
  file_size: number
  created_at: string
}

interface StudentMessageRow {
  id: string
  direction: 'teacher_to_student' | 'student_to_teacher'
  sender_label: string
  subject: string
  message: string
  is_read: boolean
  created_at: string
}

interface StudentProfile {
  id: string
  login_id: string
  full_name: string
  class_level: number
  board: 'CBSE' | 'ICSE' | 'ISC' | 'WB'
  can_message_teacher: boolean
}

export default function StudentPortal() {
  const [loadingSession, setLoadingSession] = useState(true)
  const [student, setStudent] = useState<StudentProfile | null>(null)
  const [reports, setReports] = useState<ExamReportRow[]>([])
  const [attendance, setAttendance] = useState<AttendanceRow[]>([])
  const [documents, setDocuments] = useState<StudentDocRow[]>([])
  const [messages, setMessages] = useState<StudentMessageRow[]>([])

  const [portalTab, setPortalTab] = useState<
    'marks' | 'attendance' | 'documents' | 'messages'
  >('marks')

  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Student-to-teacher message form
  const [replySubject, setReplySubject] = useState('')
  const [replyBody, setReplyBody] = useState('')
  const [replySending, setReplySending] = useState(false)
  const [replyStatus, setReplyStatus] = useState('')

  const loadAuthenticatedStudentData = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.app_metadata?.role !== 'student') {
      setStudent(null)
      setReports([])
      setAttendance([])
      setDocuments([])
      setMessages([])
      setLoadingSession(false)
      return
    }

    const { data: profile, error: profileErr } = await supabase
      .from('students')
      .select('id, login_id, full_name, class_level, board, can_message_teacher')
      .eq('auth_user_id', user.id)
      .maybeSingle()

    if (profileErr || !profile) {
      setStudent(null)
      setReports([])
      setAttendance([])
      setDocuments([])
      setMessages([])
      setLoadingSession(false)
      return
    }

    const [
      { data: reportRows },
      { data: attRows },
      { data: docRows },
      { data: msgRows },
    ] = await Promise.all([
      supabase
        .from('exam_reports')
        .select(
          'id, test_title, subject, marks_obtained, max_marks, exam_date, remarks'
        )
        .eq('student_id', profile.id)
        .order('exam_date', { ascending: false }),
      supabase
        .from('attendance_records')
        .select('id, class_date, schedule_slot, subject, status, note')
        .eq('student_id', profile.id)
        .order('class_date', { ascending: false }),
      supabase
        .from('student_documents')
        .select(
          'id, title, description, file_name, file_path, file_size, created_at'
        )
        .eq('student_id', profile.id)
        .order('created_at', { ascending: false }),
      supabase
        .from('student_messages')
        .select('id, direction, sender_label, subject, message, is_read, created_at')
        .eq('student_id', profile.id)
        .order('created_at', { ascending: false }),
    ])

    setStudent(profile as StudentProfile)
    setReports((reportRows as ExamReportRow[]) || [])
    setAttendance((attRows as AttendanceRow[]) || [])
    setDocuments((docRows as StudentDocRow[]) || [])
    setMessages((msgRows as StudentMessageRow[]) || [])
    setLoadingSession(false)
  }

  useEffect(() => {
    void loadAuthenticatedStudentData()
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void loadAuthenticatedStudentData()
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    const cleanId = loginId.trim()
    if (!cleanId || !password) {
      setError('Please enter both your Student Login ID and Password.')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      const email = `${cleanId.toLowerCase()}@student.rankars.internal`
      const { data, error: signInErr } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (signInErr || !data.user) {
        setError('Invalid Student Login ID or Password.')
        return
      }

      if (data.user.app_metadata?.role !== 'student') {
        await supabase.auth.signOut()
        setError('Access restricted to registered students only.')
        return
      }

      setPassword('')
      await loadAuthenticatedStudentData()
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleMarkMessageRead = async (msgId: string) => {
    const { error } = await supabase
      .from('student_messages')
      .update({ is_read: true })
      .eq('id', msgId)
    if (!error) {
      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, is_read: true } : m))
      )
    }
  }

  const handleSendToTeacher = async (e: FormEvent) => {
    e.preventDefault()
    if (!student || !student.can_message_teacher) return
    if (!replySubject.trim() || !replyBody.trim()) {
      setReplyStatus('Please enter both subject and message.')
      return
    }
    setReplySending(true)
    setReplyStatus('')
    try {
      const { error: insertErr } = await supabase
        .from('student_messages')
        .insert({
          student_id: student.id,
          direction: 'student_to_teacher',
          sender_label: `${student.full_name} (${student.login_id})`,
          subject: replySubject.trim(),
          message: replyBody.trim(),
        })
      if (insertErr) {
        setReplyStatus(`Unable to send: ${insertErr.message}`)
        return
      }
      setReplySubject('')
      setReplyBody('')
      setReplyStatus('Message sent to Teacher!')
      await loadAuthenticatedStudentData()
      setTimeout(() => setReplyStatus(''), 3000)
    } finally {
      setReplySending(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setStudent(null)
    setReports([])
    setAttendance([])
    setDocuments([])
    setLoginId('')
    setPassword('')
    setSubjectFilter('All')
  }

  const handleDownloadDocument = async (doc: StudentDocRow) => {
    const { data, error } = await supabase.storage
      .from('student-documents')
      .createSignedUrl(doc.file_path, 300)
    if (!error && data?.signedUrl) {
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer')
    }
  }

  if (loadingSession) {
    return (
      <section className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-blue-900/12 rounded-2xl p-8 text-sm font-semibold text-[#1E3A8A]">
          Verifying secure session...
        </div>
      </section>
    )
  }

  if (!student) {
    return (
      <section className="max-w-xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="bg-white border border-blue-900/15 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <span className="w-12 h-12 rounded-2xl bg-[#1E3A8A] text-[#F59E0B] flex items-center justify-center mx-auto shadow-sm">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </span>
            <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold">
              Protected Student Portal
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E3A8A]">
              Student Marks, Attendance &amp; Docs
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Sign in with the fixed Login ID &amp; Password provided by your
              teacher to view your personal test marks, attendance, and study
              documents.
            </p>
          </div>

          <form onSubmit={handleLogin} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="student-login-id"
                className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
              >
                Student Login ID
              </label>
              <input
                id="student-login-id"
                type="text"
                autoComplete="username"
                value={loginId}
                onChange={(e) => {
                  setLoginId(e.target.value)
                  if (error) setError('')
                }}
                placeholder="e.g. RNK-08-AARAV-4821"
                className="w-full px-4 py-3 rounded-xl bg-[#F0F9FF]/60 border border-blue-900/15 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
              />
            </div>

            <div>
              <label
                htmlFor="student-password"
                className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
              >
                Password
              </label>
              <input
                id="student-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-[#F0F9FF]/60 border border-blue-900/15 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold hover:bg-[#2563EB] transition-colors cursor-pointer disabled:opacity-60"
            >
              {isSubmitting ? 'Verifying Credentials...' : 'Sign In to My Portal'}
            </button>
          </form>

          <div className="bg-[#F0F9FF] border border-blue-100 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected by server-side Supabase Auth &amp; Row-Level Security.
              You can access only your own marks, attendance, and documents.
            </span>
          </div>
        </div>
      </section>
    )
  }

  const subjects = ['All', ...Array.from(new Set(reports.map((r) => r.subject)))]
  const visibleReports =
    subjectFilter === 'All'
      ? reports
      : reports.filter((r) => r.subject === subjectFilter)

  const totalObtained = visibleReports.reduce(
    (sum, r) => sum + Number(r.marks_obtained),
    0
  )
  const totalMax = visibleReports.reduce(
    (sum, r) => sum + Number(r.max_marks),
    0
  )
  const overallPct =
    totalMax > 0 ? Math.round((totalObtained / totalMax) * 100) : 0

  const presentCount = attendance.filter((a) => a.status === 'Present').length
  const attPct =
    attendance.length > 0
      ? Math.round((presentCount / attendance.length) * 100)
      : 0

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-2xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="w-12 h-12 rounded-2xl bg-white/15 text-[#F59E0B] flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#F59E0B] font-bold">
              ID: {student.login_id} • Class {student.class_level} •{' '}
              {student.board}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
              Welcome, {student.full_name}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Exam Average
          </p>
          <p className="font-display text-3xl font-extrabold text-emerald-700 mt-1">
            {overallPct}%
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {totalObtained} / {totalMax} ({visibleReports.length} tests)
          </p>
        </div>

        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Class Attendance
          </p>
          <p className="font-display text-3xl font-extrabold text-[#1E3A8A] mt-1">
            {attPct}%
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            {presentCount} / {attendance.length} classes present
          </p>
        </div>

        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Study Documents
          </p>
          <p className="font-display text-3xl font-extrabold text-[#1E3A8A] mt-1">
            {documents.length}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">
            Uploaded specifically for you
          </p>
        </div>
      </div>

      {/* Portal Tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPortalTab('marks')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            portalTab === 'marks'
              ? 'bg-[#1E3A8A] text-white'
              : 'bg-white text-[#1E3A8A] border border-blue-900/15 hover:border-[#2563EB]'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Exam Marks ({reports.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setPortalTab('attendance')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            portalTab === 'attendance'
              ? 'bg-[#1E3A8A] text-white'
              : 'bg-white text-[#1E3A8A] border border-blue-900/15 hover:border-[#2563EB]'
          }`}
        >
          <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          <span>Attendance &amp; Schedule ({attendance.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setPortalTab('documents')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            portalTab === 'documents'
              ? 'bg-[#1E3A8A] text-white'
              : 'bg-white text-[#1E3A8A] border border-blue-900/15 hover:border-[#2563EB]'
          }`}
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>My Documents ({documents.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setPortalTab('messages')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
            portalTab === 'messages'
              ? 'bg-[#1E3A8A] text-white'
              : 'bg-white text-[#1E3A8A] border border-blue-900/15 hover:border-[#2563EB]'
          }`}
        >
          <MessageSquare className="w-4 h-4" aria-hidden="true" />
          <span>
            Messages (
            {messages.filter(
              (m) => m.direction === 'teacher_to_student' && !m.is_read
            ).length > 0
              ? `${
                  messages.filter(
                    (m) => m.direction === 'teacher_to_student' && !m.is_read
                  ).length
                } new`
              : messages.length}
            )
          </span>
        </button>
      </div>

      {/* TAB 1: Marks */}
      {portalTab === 'marks' && (
        <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
              My Test Series Marks &amp; Exam Reports
            </h2>
            <div className="flex flex-wrap gap-2">
              {subjects.map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    subjectFilter === sub
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-[#F0F9FF] text-[#1E3A8A] border-blue-900/15 hover:border-[#2563EB]'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {visibleReports.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No test paper marks uploaded yet for this selection.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#F0F9FF] border-b border-blue-900/10 text-xs uppercase tracking-wider text-[#1E3A8A]">
                    <th className="py-3 px-4 font-bold">Test Title</th>
                    <th className="py-3 px-4 font-bold">Subject</th>
                    <th className="py-3 px-4 font-bold">Date</th>
                    <th className="py-3 px-4 font-bold">Marks</th>
                    <th className="py-3 px-4 font-bold">Teacher Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {visibleReports.map((r) => {
                    const pct = Math.round(
                      (Number(r.marks_obtained) / Number(r.max_marks)) * 100
                    )
                    return (
                      <tr key={r.id} className="hover:bg-blue-50/30">
                        <td className="py-3.5 px-4 font-bold text-[#1E3A8A]">
                          {r.test_title}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-slate-700">
                          {r.subject}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">
                          {r.exam_date}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs">
                            <Award className="w-3.5 h-3.5" aria-hidden="true" />
                            {r.marks_obtained} / {r.max_marks} ({pct}%)
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {r.remarks || '—'}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Daily Attendance & Class Schedule */}
      {portalTab === 'attendance' && (
        <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-5">
          <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
            Daily Class Schedule &amp; Attendance Log
          </h2>

          {attendance.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No attendance records logged yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#F0F9FF] border-b border-blue-900/10 text-xs uppercase tracking-wider text-[#1E3A8A]">
                    <th className="py-3 px-4 font-bold">Date</th>
                    <th className="py-3 px-4 font-bold">Schedule Slot</th>
                    <th className="py-3 px-4 font-bold">Subject</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                    <th className="py-3 px-4 font-bold">Class Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                  {attendance.map((att) => (
                    <tr key={att.id} className="hover:bg-blue-50/30">
                      <td className="py-3.5 px-4 font-bold text-[#1E3A8A]">
                        {att.class_date}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        {att.schedule_slot}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-700">
                        {att.subject}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                            att.status === 'Present'
                              ? 'bg-emerald-50 text-emerald-700'
                              : att.status === 'Late'
                                ? 'bg-amber-100 text-amber-900'
                                : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {att.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {att.note || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Individual Student Documents */}
      {portalTab === 'documents' && (
        <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-5">
          <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
            Study Documents &amp; Notes Assigned to You
          </h2>

          {documents.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-sm">
              No personal documents uploaded for your ID yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {documents.map((doc) => (
                <article
                  key={doc.id}
                  className="bg-[#F0F9FF]/70 border border-blue-900/12 rounded-2xl p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                        {doc.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0">
                        {Math.max(1, Math.round(doc.file_size / 1024))} KB
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">
                      File: {doc.file_name}
                    </p>
                    {doc.description && (
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white border border-blue-900/8 rounded-xl p-3">
                        {doc.description}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDownloadDocument(doc)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#2563EB] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                    <span>Open / Download Document</span>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: Private / Anonymous Messages & Student-to-Teacher */}
      {portalTab === 'messages' && (
        <div className="space-y-6">
          <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
                Message Teacher
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  student.can_message_teacher
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {student.can_message_teacher
                  ? 'Allowed by Teacher'
                  : 'Restricted by Teacher'}
              </span>
            </div>

            {student.can_message_teacher ? (
              <form onSubmit={handleSendToTeacher} className="space-y-3">
                <input
                  type="text"
                  value={replySubject}
                  onChange={(e) => setReplySubject(e.target.value)}
                  placeholder="Subject (e.g. Doubt in Quadratic Equations)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F0F9FF]/60 border border-blue-900/15 text-sm text-slate-900"
                />
                <textarea
                  rows={3}
                  value={replyBody}
                  onChange={(e) => setReplyBody(e.target.value)}
                  placeholder="Write your message to the teacher..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F0F9FF]/60 border border-blue-900/15 text-sm text-slate-900"
                />
                {replyStatus && (
                  <p className="text-xs font-bold text-emerald-700">
                    {replyStatus}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={replySending}
                  className="px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#2563EB] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {replySending ? 'Sending...' : 'Send Message to Teacher'}
                </button>
              </form>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4">
                Sending messages to the teacher is currently turned off for your
                ID. Your teacher can allow it anytime from the Teacher Portal.
              </p>
            )}
          </div>

          <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-5">
            <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
              Private Notices &amp; Message History
            </h2>

            {messages.length === 0 ? (
              <div className="py-12 text-center text-slate-500 text-sm">
                No private messages yet.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((m) => {
                  const fromStudent = m.direction === 'student_to_teacher'
                  return (
                    <article
                      key={m.id}
                      className={`rounded-2xl p-5 border space-y-2 ${
                        fromStudent
                          ? 'bg-blue-50/60 border-blue-200'
                          : m.is_read
                            ? 'bg-[#F0F9FF]/50 border-blue-900/10'
                            : 'bg-amber-50/60 border-amber-300'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            fromStudent
                              ? 'bg-blue-700 text-white'
                              : 'bg-[#1E3A8A] text-[#F59E0B]'
                          }`}
                        >
                          {fromStudent ? 'Sent by You to Teacher' : m.sender_label}
                        </span>
                        <span className="text-xs text-slate-500">
                          {m.created_at.split('T')[0]}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                        {m.subject}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {m.message}
                      </p>
                      {!fromStudent && !m.is_read && (
                        <button
                          type="button"
                          onClick={() => handleMarkMessageRead(m.id)}
                          className="mt-1 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                          Mark as Read ✓
                        </button>
                      )}
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
