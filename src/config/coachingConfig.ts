export const COACHING_CONFIG = {
  name: 'The Rankars Coaching Classes',
  tagline: 'Build Rankars, Boost Minds',
  boards: ['CBSE', 'ICSE', 'ISC', 'WB'],
  scheduleSummary:
    'Classes 4 Days a Week • Flexible Timing • Extra Classes During Exams',
  phoneDisplay: '8820005297',
  phoneFull: '+91-8820005297',
  telHref: 'tel:+918820005297',
  whatsappNumber: '918820005297',
  whatsappBaseUrl: 'https://wa.me/918820005297',
  locationArea:
    "GUPTA'S, 1817 Naskarhatt Madhyampara, Loknath Place, Plot No 40, Kolkata - 700039",
  email: '[admissions@therankarscoaching.in]',
  googleMapEmbedUrl:
    'https://maps.google.com/maps?q=GUPTA%27S%201817%20Naskarhatt%20Madhyampara%20loknath%20place%20plot%20no%2040%20kolkata%20700039&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=GUPTA%27S%201817%20Naskarhatt%20Madhyampara%20loknath%20place%20plot%20no%2040%20kolkata%20700039',
}

export function buildWhatsAppUrl(message: string): string {
  return `${COACHING_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export interface CourseProgram {
  id: string
  title: string
  classes: string
  subjects: string
  boards: string[]
  description: string
  highlights: string[]
}

export const COURSE_PROGRAMS: CourseProgram[] = [
  {
    id: 'classes-1-7',
    title: 'All Subjects',
    classes: 'Classes 1st to 7th',
    subjects: 'English, Maths, Science, Social Studies & Second Language',
    boards: ['CBSE', 'ICSE', 'ISC', 'WB'],
    description:
      'Strong foundational learning with patient explanation, daily homework support, and regular concept checks so young learners enjoy studying.',
    highlights: [
      'Classes 4 Days a Week',
      'Flexible Batch Timing',
      'Daily Progress Tracking',
      'Extra Classes During Exams',
    ],
  },
  {
    id: 'classes-8-10',
    title: 'Science & Maths',
    classes: 'Classes 8th to 10th',
    subjects: 'Mathematics, Physics, Chemistry & Biology',
    boards: ['CBSE', 'ICSE', 'ISC', 'WB'],
    description:
      'Focused board-oriented preparation with numerical practice, chapter-wise tests, and dedicated extra support for students who need more attention.',
    highlights: [
      'Classes 4 Days a Week',
      'Regular Tests & Exams',
      'Extra Effort for Weak Students',
      'Extra Classes During Exams',
    ],
  },
]

export interface ResultPlaceholder {
  id: string
  studentName: string
  classAndBoard: string
  scoreLabel: string
  photoPlaceholderLabel: string
  feedback: string
}

export const RESULT_PLACEHOLDERS: ResultPlaceholder[] = [
  {
    id: 'result-1',
    studentName: '[Student Name 1]',
    classAndBoard: 'Class 10 • CBSE / ICSE / WB',
    scoreLabel: '[Score: e.g., 92% in Maths & Science]',
    photoPlaceholderLabel: '[Student Photo]',
    feedback:
      '“[Placeholder: Daily progress tracking and extra classes before exams helped build real confidence and steady improvement.]”',
  },
  {
    id: 'result-2',
    studentName: '[Student Name 2]',
    classAndBoard: 'Class 8 • ICSE / CBSE',
    scoreLabel: '[Score: e.g., +20% Term Improvement]',
    photoPlaceholderLabel: '[Student Photo]',
    feedback:
      '“[Placeholder: Teachers are patient and give extra effort to weak areas without rushing the syllabus.]”',
  },
  {
    id: 'result-3',
    studentName: '[Parent Name 3]',
    classAndBoard: 'Parent of Class 5 Student',
    scoreLabel: '[Feedback: All Subjects]',
    photoPlaceholderLabel: '[Parent / Student Photo]',
    feedback:
      '“[Placeholder: Friendly learning atmosphere and flexible timing made it easy for our child to stay consistent.]”',
  },
  {
    id: 'result-4',
    studentName: '[Student Name 4]',
    classAndBoard: 'Class 9 • WB / CBSE',
    scoreLabel: '[Score: e.g., 89% in Science]',
    photoPlaceholderLabel: '[Student Photo]',
    feedback:
      '“[Placeholder: Weekly chapter tests removed exam fear and helped identify mistakes early.]”',
  },
]

