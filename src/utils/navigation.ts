export type PageId =
  | 'home'
  | 'courses'
  | 'mock-papers'
  | 'features'
  | 'results'
  | 'resources'
  | 'student-portal'
  | 'contact'

const VALID_PAGES: PageId[] = [
  'home',
  'courses',
  'mock-papers',
  'features',
  'results',
  'resources',
  'student-portal',
  'contact',
]

export function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home'
  const raw = window.location.hash.replace(/^#\/?/, '').trim() as PageId
  return VALID_PAGES.includes(raw) ? raw : 'home'
}

export function navigateToPage(page: PageId): void {
  if (typeof window === 'undefined') return
  const nextHash = page === 'home' ? '#/' : `#/${page}`
  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash
  }
  window.scrollTo({ top: 0, behavior: 'auto' })
}

