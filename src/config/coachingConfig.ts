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
  email: 'admissions@therankarscoaching.in',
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
    studentName: 'Aarav Chatterjee',
    classAndBoard: 'Class 10 • CBSE Board',
    scoreLabel: '94% in Maths & Science',
    photoPlaceholderLabel: 'Class 10 Batch',
    feedback:
      '“Daily progress tracking and extra revision classes before pre-boards helped me solve numericals with full confidence.”',
  },
  {
    id: 'result-2',
    studentName: 'Sneha Mukherjee',
    classAndBoard: 'Class 8 • ICSE Board',
    scoreLabel: 'Strong Concept Growth',
    photoPlaceholderLabel: 'Class 8 Batch',
    feedback:
      '“Teachers explain every chapter patiently from basics and give extra attention whenever a topic feels tough.”',
  },
  {
    id: 'result-3',
    studentName: 'Mrs. Priya Sen (Parent)',
    classAndBoard: 'Parent of Class 5 Student • WB',
    scoreLabel: 'Consistent Weekly Progress',
    photoPlaceholderLabel: 'Parent Review',
    feedback:
      '“The friendly classroom atmosphere and flexible 4-day schedule made my child look forward to studying every week.”',
  },
  {
    id: 'result-4',
    studentName: 'Rohan Bose',
    classAndBoard: 'Class 9 • WB Board',
    scoreLabel: '91% in Physical Science',
    photoPlaceholderLabel: 'Class 9 Batch',
    feedback:
      '“Weekly chapter tests removed exam fear completely and helped me spot and fix small mistakes early.”',
  },
]

