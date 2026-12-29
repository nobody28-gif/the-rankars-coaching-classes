export interface ExamReport {
  id: string
  testTitle: string
  subject: string
  marksObtained: number
  maxMarks: number
  examDate: string
  remarks: string
}

export interface StudentRecord {
  id: string
  loginId: string
  passwordHash: string
  salt: string
  fullName: string
  classLevel: number
  board: 'CBSE' | 'ICSE' | 'ISC' | 'WB'
  address: string
  phoneNumber: string
  guardianNumber: string
  createdAt: string
  reports: ExamReport[]
}

const PORTAL_STORAGE_KEY = 'rankars_secure_portal_v1'
const SESSION_KEY = 'rankars_student_session_v1'
const LOCKOUT_KEY = 'rankars_student_lockout_v1'

export async function hashPasswordWithSalt(
  password: string,
  salt: string
): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(`${salt}:${password}`)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function loadAllStudents(): StudentRecord[] {
  try {
    const raw = localStorage.getItem(PORTAL_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function getLockoutState(): { attempts: number; lockedUntil: number } {
  try {
    const raw = localStorage.getItem(LOCKOUT_KEY)
    if (!raw) return { attempts: 0, lockedUntil: 0 }
    return JSON.parse(raw)
  } catch {
    return { attempts: 0, lockedUntil: 0 }
  }
}

export function recordFailedAttempt(): { attempts: number; lockedUntil: number } {
  const current = getLockoutState()
  const nextAttempts = current.attempts + 1
  const lockedUntil =
    nextAttempts >= 5 ? Date.now() + 5 * 60 * 1000 : current.lockedUntil
  const next = { attempts: nextAttempts, lockedUntil }
  try {
    localStorage.setItem(LOCKOUT_KEY, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
  return next
}

export function clearLockout(): void {
  try {
    localStorage.removeItem(LOCKOUT_KEY)
  } catch {
    // ignore
  }
}

export async function authenticateStudent(
  loginId: string,
  password: string
): Promise<StudentRecord | null> {
  const students = loadAllStudents()
  const normalizedId = loginId.trim().toUpperCase()
  const match = students.find(
    (s) => s.loginId.trim().toUpperCase() === normalizedId
  )
  if (!match) return null

  const candidateHash = await hashPasswordWithSalt(password, match.salt)
  if (candidateHash !== match.passwordHash) return null
  return match
}

export function getActiveStudentSession(): StudentRecord | null {
  try {
    const sessionId = sessionStorage.getItem(SESSION_KEY)
    if (!sessionId) return null
    const students = loadAllStudents()
    return students.find((s) => s.id === sessionId) || null
  } catch {
    return null
  }
}

export function setActiveStudentSession(studentId: string): void {
  try {
    sessionStorage.setItem(SESSION_KEY, studentId)
  } catch {
    // ignore
  }
}

export function clearActiveStudentSession(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // ignore
  }
}

