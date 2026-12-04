// ======= EDIT YOUR WEBSITE CONTENT HERE =======
// Anything marked [PLACEHOLDER] must be replaced with real academy information.
export const theme = { violet: '#282236', rose: '#C65D78', gold: '#E8C76F', white: '#F7F6F1' } // also in src/styles/main.css

const PH = '/images/gallery/placeholder.svg' // replace with e.g. '/images/gallery/cultural-performance-01.webp'

export const academy = {
  name: 'Sri Priyalaya Arts Academy', short: 'SPAA', logo: '/images/logo/spaa-logo.svg',
  hero: '/images/hero/academy-hero.svg',
  headline: 'Where Tradition Finds Its Voice',
  intro: '[PLACEHOLDER] A short welcome message about the academy.',
  introPhoto: PH,
}
export const about = {
  history: '[PLACEHOLDER] Background and history of the academy.',
  vision: '[PLACEHOLDER] Vision statement.',
  mission: '[PLACEHOLDER] Mission statement.',
  philosophy: '[PLACEHOLDER] Teaching philosophy.',
  values: '[PLACEHOLDER] Values.',
  approach: '[PLACEHOLDER] Artistic approach.',
}
export const activities = [
  { name: '[PLACEHOLDER] Activity 1', description: 'Describe this class or programme.', photo: PH, info: 'Optional: timings, age group' },
  { name: '[PLACEHOLDER] Activity 2', description: 'Describe this class or programme.', photo: PH, info: '' },
  { name: '[PLACEHOLDER] Activity 3', description: 'Describe this class or programme.', photo: PH, info: '' },
]
export const journey = [
  { year: '[Year]', title: '[PLACEHOLDER] Milestone or achievement', text: 'Describe it here.', photo: PH },
  { year: '[Year]', title: '[PLACEHOLDER] Annual function', text: 'Describe it here.', photo: PH },
]
export const galleryCategories = ['Performances', 'Annual Celebrations', 'Workshops']
export const gallery = [
  { src: PH, thumb: PH, alt: 'Demo image – replace', category: 'Performances' },
  { src: PH, thumb: PH, alt: 'Demo image – replace', category: 'Annual Celebrations' },
  { src: PH, thumb: PH, alt: 'Demo image – replace', category: 'Workshops' },
]
// YouTube video IDs (the part after v=). Loads only when clicked.
export const videos: { id: string; title: string }[] = []
export const events = [
  { title: '[PLACEHOLDER] Event title', date: '[Date]', description: 'Describe the event.', photo: PH, info: '' },
]
export const contact = {
  address: '[PLACEHOLDER] Academy address', phone: '', email: '', whatsapp: '', // whatsapp: digits with country code, e.g. 919876543210
  mapsUrl: '', // paste Google Maps link
  social: [] as { label: string; url: string }[], // e.g. { label: 'Instagram', url: 'https://...' }
}
