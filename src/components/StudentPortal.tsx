import { useEffect, useState, type FormEvent } from 'react'
import {
  Award,
  BookOpen,
  Lock,
  LogOut,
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

interface StudentProfile {
  id: string
  login_id: string
  full_name: string
  class_level: number
  board: 'CBSE' | 'ICSE' | 'ISC' | 'WB'
}

export default function StudentPortal() {
  const [loadingSession, setLoadingSession] = useState(true)
  const [student, setStudent] = useState<StudentProfile | null>(null)
  const [reports, setReports] = useState<ExamReportRow[]>([])

  const [loginId, setLoginId] = useState('')
  const [password, setPassword] = useState('')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const loadAuthenticatedStudentData = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user || user.app_metadata?.role !== 'student') {
      setStudent(null)
      setReports([])
      setLoadingSession(false)
      return
    }

    const { data: profile, error: profileErr } = await supabase
      .from('students')
      .select('id, login_id, full_name, class_level, board')
      .eq('auth_user_id', user.id)
      .maybeSingle()

    if (profileErr || !profile) {
      setStudent(null)
      setReports([])
      setLoadingSession(false)
      return
    }

    const { data: reportRows } = await supabase
      .from('exam_reports')
      .select('id, test_title, subject, marks_obtained, max_marks, exam_date, remarks')
      .eq('student_id', profile.id)
      .order('exam_date', { ascending: false })

    setStudent(profile as StudentProfile)
    setReports((reportRows as ExamReportRow[]) || [])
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

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setStudent(null)
    setReports([])
    setLoginId('')
    setPassword('')
    setSubjectFilter('All')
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
              Student Marks &amp; Report Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Sign in with the fixed Login ID &amp; Password provided by your
              teacher to view your personal test paper marks and exam reports.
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
              {isSubmitting ? 'Verifying Credentials...' : 'Sign In to My Reports'}
            </button>
          </form>

          <div className="bg-[#F0F9FF] border border-blue-100 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected by server-side Supabase Auth &amp; Row-Level Security.
              You can access only your own test marks across any device.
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

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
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

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Tests Recorded
          </p>
          <p className="font-display text-3xl font-extrabold text-[#1E3A8A] mt-1">
            {visibleReports.length}
          </p>
        </div>

        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Total Score
          </p>
          <p className="font-display text-3xl font-extrabold text-[#1E3A8A] mt-1">
            {totalObtained} / {totalMax}
          </p>
        </div>

        <div className="bg-white border border-blue-900/12 rounded-2xl p-5">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-bold">
            Overall Percentage
          </p>
          <p className="font-display text-3xl font-extrabold text-emerald-700 mt-1">
            {overallPct}%
          </p>
        </div>
      </div>

      <div className="bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold text-[#1E3A8A]">
              My Test Series Marks &amp; Exam Reports
            </h2>
          </div>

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
            No test paper marks uploaded yet for this selection. Check back
            after your next weekly test!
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
    </section>
  )
}
