import { useState, type FormEvent } from 'react'
import {
  Check,
  Copy,
  FilePlus2,
  KeyRound,
  Lock,
  LogOut,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react'
import {
  addExamReport,
  changeStudentPassword,
  generateStrongPassword,
  isTeacherAuthenticated,
  loadStudents,
  logoutTeacher,
  registerStudent,
  verifyTeacherUsername,
  type StudentRecord,
} from './utils/teacherStore'

const SUBJECTS_ALL = [
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'Social Studies',
]

export default function App() {
  const [authed, setAuthed] = useState<boolean>(isTeacherAuthenticated)
  const [usernameInput, setUsernameInput] = useState('')
  const [authError, setAuthError] = useState('')

  const [students, setStudents] = useState<StudentRecord[]>(loadStudents)
  const [activeTab, setActiveTab] = useState<'register' | 'marks' | 'passwords'>(
    'register'
  )

  // Register student form state
  const [fullName, setFullName] = useState('')
  const [classLevel, setClassLevel] = useState<number>(8)
  const [board, setBoard] = useState<'CBSE' | 'ICSE' | 'ISC' | 'WB'>('CBSE')
  const [address, setAddress] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [guardianNumber, setGuardianNumber] = useState('')
  const [regError, setRegError] = useState('')
  const [generatedCreds, setGeneratedCreds] = useState<{
    loginId: string
    password: string
    name: string
    phone: string
  } | null>(null)
  const [copied, setCopied] = useState(false)

  // Marks uploader state
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    () => loadStudents()[0]?.id || ''
  )
  const [testTitle, setTestTitle] = useState('Test Series 1')
  const [subject, setSubject] = useState('Mathematics')
  const [marksObtained, setMarksObtained] = useState('')
  const [maxMarks, setMaxMarks] = useState('50')
  const [examDate, setExamDate] = useState(
    () => new Date().toISOString().split('T')[0]
  )
  const [remarks, setRemarks] = useState('')
  const [marksSavedMsg, setMarksSavedMsg] = useState('')

  // Manual password reset state
  const [resetStudentId, setResetStudentId] = useState<string>(
    () => loadStudents()[0]?.id || ''
  )
  const [newPasswordInput, setNewPasswordInput] = useState('')
  const [resetMsg, setResetMsg] = useState('')

  const handleTeacherLogin = (e: FormEvent) => {
    e.preventDefault()
    const res = verifyTeacherUsername(usernameInput)
    if (!res.ok) {
      setAuthError(res.message || 'Access denied.')
      return
    }
    setAuthError('')
    setAuthed(true)
    setUsernameInput('')
  }

  const handleLogout = () => {
    logoutTeacher()
    setAuthed(false)
  }

  const handleRegisterStudent = async (e: FormEvent) => {
    e.preventDefault()
    if (
      fullName.trim().length < 2 ||
      address.trim().length < 4 ||
      phoneNumber.replace(/\D/g, '').length < 10 ||
      guardianNumber.replace(/\D/g, '').length < 10
    ) {
      setRegError(
        'Please fill Name, complete Address, and valid 10-digit Student & Guardian numbers.'
      )
      return
    }

    setRegError('')
    const { student, plainPassword } = await registerStudent({
      fullName,
      classLevel,
      board,
      address,
      phoneNumber,
      guardianNumber,
    })

    const updated = loadStudents()
    setStudents(updated)
    setSelectedStudentId(student.id)
    setResetStudentId(student.id)
    setGeneratedCreds({
      loginId: student.loginId,
      password: plainPassword,
      name: student.fullName,
      phone: student.guardianNumber,
    })
    setFullName('')
    setAddress('')
    setPhoneNumber('')
    setGuardianNumber('')
  }

  const handleCopyCreds = () => {
    if (!generatedCreds) return
    const text = `The Rankars Coaching Classes — Student Portal Login\nStudent: ${generatedCreds.name}\nLogin ID: ${generatedCreds.loginId}\nPassword: ${generatedCreds.password}`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleUploadMarks = (e: FormEvent) => {
    e.preventDefault()
    if (!selectedStudentId) return
    const scored = Number(marksObtained)
    const max = Number(maxMarks)
    if (Number.isNaN(scored) || Number.isNaN(max) || max <= 0 || scored < 0 || scored > max) {
      setMarksSavedMsg('Please enter valid marks (0 to Max Marks).')
      return
    }

    const updated = addExamReport(selectedStudentId, {
      testTitle: testTitle.trim() || 'Weekly Test',
      subject,
      marksObtained: scored,
      maxMarks: max,
      examDate,
      remarks: remarks.trim(),
    })
    setStudents(updated)
    setMarksObtained('')
    setRemarks('')
    setMarksSavedMsg('Marks & exam report uploaded securely!')
    setTimeout(() => setMarksSavedMsg(''), 3000)
  }

  const handleManualPasswordReset = async (e: FormEvent) => {
    e.preventDefault()
    if (!resetStudentId || newPasswordInput.trim().length < 6) {
      setResetMsg('Enter a strong password (minimum 6 characters).')
      return
    }
    const ok = await changeStudentPassword(
      resetStudentId,
      newPasswordInput.trim()
    )
    if (ok) {
      setStudents(loadStudents())
      setResetMsg(`Password updated securely to: ${newPasswordInput.trim()}`)
      setNewPasswordInput('')
    }
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-7 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <span className="w-12 h-12 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </span>
            <p className="text-[11px] uppercase tracking-[0.2em] text-amber-400 font-bold">
              Teacher-Only Automation Portal
            </p>
            <h1 className="text-2xl font-bold text-white">
              The Rankars Coaching Classes
            </h1>
            <p className="text-xs text-slate-400">
              Restricted access. Enter your authorized Teacher Username to
              register students, generate fixed IDs/passwords, and upload marks.
            </p>
          </div>

          <form onSubmit={handleTeacherLogin} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="teacher-username"
                className="block text-xs uppercase tracking-wider font-semibold text-slate-300 mb-1.5"
              >
                Teacher Username
              </label>
              <input
                id="teacher-username"
                type="text"
                autoComplete="username"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value)
                  if (authError) setAuthError('')
                }}
                placeholder="Enter authorized teacher username"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            {authError && (
              <div className="flex items-start gap-2 text-xs text-red-300 bg-red-950/60 border border-red-800 rounded-xl p-3">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors cursor-pointer"
            >
              Verify &amp; Enter Teacher Portal
            </button>
          </form>

          <div className="text-[11px] text-slate-400 bg-slate-950/70 border border-slate-800 rounded-xl p-3 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Protected against brute-force attempts (5-attempt lockout).
              Production multi-device RLS schema included in{' '}
              <code>supabase/schema.sql</code>.
            </span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-amber-400 font-bold">
              Teacher Automation Console
            </p>
            <h1 className="text-xl font-bold text-white">
              The Rankars Coaching Classes — Student &amp; Marks Manager
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
              {students.length} Registered Students
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lock &amp; Exit</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('register')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'register'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Register Student &amp; Generate ID</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('marks')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'marks'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <FilePlus2 className="w-4 h-4" aria-hidden="true" />
            <span>Upload Test Marks &amp; Reports</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('passwords')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              activeTab === 'passwords'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
            }`}
          >
            <KeyRound className="w-4 h-4" aria-hidden="true" />
            <span>Manual Password Change</span>
          </button>
        </div>

        {/* TAB 1: Register Student */}
        {activeTab === 'register' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleRegisterStudent}
              noValidate
              className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4"
            >
              <h2 className="text-lg font-bold text-white">
                New Student Registration
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Student Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Chatterjee"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Class (1–10)
                  </label>
                  <select
                    value={classLevel}
                    onChange={(e) => setClassLevel(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                      <option key={c} value={c}>
                        Class {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Board
                  </label>
                  <select
                    value={board}
                    onChange={(e) =>
                      setBoard(
                        e.target.value as 'CBSE' | 'ICSE' | 'ISC' | 'WB'
                      )
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  >
                    {['CBSE', 'ICSE', 'ISC', 'WB'].map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Student Phone
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Guardian Phone
                  </label>
                  <input
                    type="tel"
                    value={guardianNumber}
                    onChange={(e) => setGuardianNumber(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Residential Address
                </label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Full home address"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                />
              </div>

              {regError && (
                <p className="text-xs text-red-400 font-semibold">{regError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors cursor-pointer"
              >
                Register &amp; Generate Fixed ID + Password
              </button>
            </form>

            {/* Generated Credentials Card */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">
                Generated Student Credentials
              </h2>
              {generatedCreds ? (
                <div className="bg-slate-950 border border-emerald-500/40 rounded-xl p-5 space-y-3">
                  <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
                    Fixed Credentials Ready — Share Privately
                  </p>
                  <div className="space-y-1.5 text-sm">
                    <p>
                      <span className="text-slate-400">Student: </span>
                      <span className="font-bold text-white">
                        {generatedCreds.name}
                      </span>
                    </p>
                    <p>
                      <span className="text-slate-400">Login ID: </span>
                      <code className="font-mono text-amber-400 font-bold">
                        {generatedCreds.loginId}
                      </code>
                    </p>
                    <p>
                      <span className="text-slate-400">Password: </span>
                      <code className="font-mono text-emerald-300 font-bold">
                        {generatedCreds.password}
                      </code>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyCreds}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Details</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://wa.me/91${generatedCreds.phone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(
                        `Hello, here are the private Student Portal login details for ${generatedCreds.name}:\nLogin ID: ${generatedCreds.loginId}\nPassword: ${generatedCreds.password}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Share via WhatsApp</span>
                    </a>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 leading-relaxed">
                  Register a student on the left to automatically generate a
                  unique fixed Login ID and a cryptographically random password.
                  Passwords are stored as salted SHA-256 hashes.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Upload Marks */}
        {activeTab === 'marks' && (
          <form
            onSubmit={handleUploadMarks}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 max-w-3xl"
          >
            <h2 className="text-lg font-bold text-white">
              Upload Test Series Marks &amp; Exam Report
            </h2>

            {students.length === 0 ? (
              <p className="text-sm text-amber-400">
                Please register at least one student first.
              </p>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Select Student
                    </label>
                    <select
                      value={selectedStudentId}
                      onChange={(e) => setSelectedStudentId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    >
                      {students.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.fullName} ({s.loginId} • Class {s.classLevel})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    >
                      {SUBJECTS_ALL.map((sub) => (
                        <option key={sub} value={sub}>
                          {sub}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Test Series / Exam Title
                    </label>
                    <input
                      type="text"
                      value={testTitle}
                      onChange={(e) => setTestTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Marks Scored
                    </label>
                    <input
                      type="number"
                      step="0.5"
                      value={marksObtained}
                      onChange={(e) => setMarksObtained(e.target.value)}
                      placeholder="e.g. 44"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Max Marks
                    </label>
                    <input
                      type="number"
                      value={maxMarks}
                      onChange={(e) => setMaxMarks(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Exam Date
                    </label>
                    <input
                      type="date"
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Teacher Remarks
                    </label>
                    <input
                      type="text"
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="e.g. Strong step-marking in algebra"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                  </div>
                </div>

                {marksSavedMsg && (
                  <p className="text-xs font-bold text-emerald-400">
                    {marksSavedMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Save Marks to Student Report
                </button>
              </>
            )}
          </form>
        )}

        {/* TAB 3: Manual Password Change */}
        {activeTab === 'passwords' && (
          <form
            onSubmit={handleManualPasswordReset}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 max-w-xl"
          >
            <h2 className="text-lg font-bold text-white">
              Manual Password Change (Teacher Only)
            </h2>
            {students.length === 0 ? (
              <p className="text-sm text-amber-400">
                No registered students yet.
              </p>
            ) : (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Select Student
                  </label>
                  <select
                    value={resetStudentId}
                    onChange={(e) => setResetStudentId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                  >
                    {students.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.loginId})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    New Password
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newPasswordInput}
                      onChange={(e) => setNewPasswordInput(e.target.value)}
                      placeholder="Enter or generate new password"
                      className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-sm text-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setNewPasswordInput(generateStrongPassword(10))
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold cursor-pointer"
                    >
                      Auto-Generate
                    </button>
                  </div>
                </div>

                {resetMsg && (
                  <p className="text-xs font-bold text-emerald-400">
                    {resetMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-amber-500 text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  Update Student Password
                </button>
              </>
            )}
          </form>
        )}

        {/* Registered Students Directory */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <h2 className="text-lg font-bold text-white">
              Registered Students Directory
            </h2>
          </div>

          {students.length === 0 ? (
            <p className="text-xs text-slate-400">
              No students registered yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px] text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase text-xs">
                    <th className="py-2.5 px-3">Login ID</th>
                    <th className="py-2.5 px-3">Name</th>
                    <th className="py-2.5 px-3">Class / Board</th>
                    <th className="py-2.5 px-3">Phone / Guardian</th>
                    <th className="py-2.5 px-3">Reports</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {students.map((s) => (
                    <tr key={s.id} className="hover:bg-slate-800/30">
                      <td className="py-3 px-3 font-mono text-amber-400 font-bold">
                        {s.loginId}
                      </td>
                      <td className="py-3 px-3 font-semibold text-white">
                        {s.fullName}
                      </td>
                      <td className="py-3 px-3 text-slate-300">
                        Class {s.classLevel} • {s.board}
                      </td>
                      <td className="py-3 px-3 text-slate-400">
                        {s.phoneNumber} / {s.guardianNumber}
                      </td>
                      <td className="py-3 px-3 font-semibold text-emerald-400">
                        {s.reports.length} uploaded
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

