// Names, help texts and choices the dashboard shows for each content file and field.
// The content itself lives in src/content/*.json (and in Firebase once you save from the dashboard).
import { socialIcons, skillIcons, awardIcons, navIcons, skillItemIcons, researchIcons, favIcons } from '../src/components/icons.js'

// The left menu of the dashboard, in order. file = src/content/<file>.json
export const FILES = [
  { file: 'profile', title: 'Profile & socials', hint: 'Your name, taglines, email, photos, CV link and social links.' },
  { file: 'about', title: 'About', hint: 'The About paragraphs and the "At a glance" panel.' },
  { file: 'education', title: 'Education', hint: 'Schools and results.' },
  { file: 'research', title: 'Research interests', hint: 'The research interest cards.' },
  { file: 'projects', title: 'Projects', hint: 'Home page project cards, and every project on the All projects page.' },
  { file: 'leadership', title: 'Leadership & co-curricular', hint: 'Current roles and earlier work.' },
  { file: 'skills', title: 'Skills', hint: 'Skill groups on the home page, the full skills page and the level names.' },
  { file: 'achievements', title: 'Achievements & competitions', hint: 'Awards, the competition highlights slider and certifications.' },
  { file: 'offClock', title: 'Off the clock', hint: 'Travels, hobbies, quotes and favourites.' },
  { file: 'caseStudy', title: 'ME 366 case study', hint: 'Everything on the QuakeSAVER case study page.' },
  { file: 'menu', title: 'Menu', hint: 'The side menu. The id must match a home section.' },
  { file: 'sections', title: 'Section headings', hint: 'The small label and big heading above each section and page.' },
  { file: 'ui', title: 'German interface words', hint: 'German for buttons and small labels. The left side is the English shown on the site.' },
]

// Friendlier names for field keys. Anything not listed is shown as is ("verifyUrl" becomes "Verify url").
export const LABELS = {
  profile: 'Profile', socials: 'Social links', roles: 'Typing roles (hero)', headline: 'Headline', tagline: 'Tagline', nickname: 'Nickname',
  photo: 'Main photo', avatar: 'Menu photo (round)', cv: 'CV file or link', glance: 'At a glance', paragraphs: 'Paragraphs', k: 'Label', v: 'Value',
  allProjects: 'All projects page', projects: 'Home page project cards', research: 'Research interests', education: 'Education', leadership: 'Current roles', skills: 'Home page skill groups', offClock: 'Off the clock', caseStudy: 'Case study', sections: 'Headings', ui: 'German words', about: 'About', earlier: 'Earlier work', skillsFull: 'Full skills page', levels: 'Skill levels', highlights: 'Highlights slider',
  slides: 'Slides', certifications: 'Certifications', achievements: 'Awards', stories: 'Travels', hobbies: 'Hobbies', lines: 'Quotes',
  favourites: 'Favourites', items: 'Items', nav: 'Menu items', meta: 'Facts', videos: 'YouTube videos', gallery: 'Photo slider', team: 'Team photo',
  verifyUrl: 'Verify link', caseStudy: 'Case study link', cta: 'Button text', url: 'Link', link: 'Button link', alt: 'Photo description',
  ratio: 'Photo shape', portrait: 'Portrait photo', diagram: 'Show the system diagram', lang: 'Is a language level', src: 'Photo', image: 'Photo',
  detail: 'Details', note: 'Note', text: 'Text', by: 'By', kind: 'Heading', event: 'Event', group: 'Group name', short: 'Short name', body: 'Paragraphs',
  list: 'Bullet points', repo: 'Code repository link', report: 'Report', poster: 'Poster', pdf: 'PDF link', course: 'Course', summary: 'Summary',
}

// One-line help under a field, by key.
export const HINTS = {
  icon: 'Pick an icon from the list.',
  link: 'A page on this site (like #case-me366) or a full https:// address. Leave empty for no button.',
  caseStudy: 'A page on this site, like #case-me366. Leave empty for no button.',
  id: 'Short name without spaces, used in links.',
  ratio: 'Width/height of the photo, like 16/9, 4/3 or 4/5.',
  alt: 'Describe the photo in a few words (read aloud by screen readers).',
  portrait: 'Tick for an upright photo: it is shown whole on a blurred fill.',
  category: 'Which filter on the All projects page it belongs to.',
  art: 'A drawing used when there is no photo.',
  level: 'How well you know it (see Skill levels).',
  verifyUrl: 'The public link where anyone can check the certificate.',
  cv: 'cv.pdf is the file in the site folder. You can also paste a link to a PDF.',
}

// Choices for some fields. Keys are field paths: file.key, with [] for list items.
const iconSets = {
  'profile.socials[].icon': socialIcons,
  'skills.skills[].icon': skillIcons,
  'achievements.achievements[].icon': awardIcons,
  'menu.nav[].icon': navIcons,
  'skills.skillsFull[].items[].icon': skillItemIcons,
  'research.research[].icon': researchIcons,
  'offClock.offClock.favourites[].icon': favIcons,
}
export function optionsFor(sig, docs) {
  if (iconSets[sig]) return Object.keys(iconSets[sig])
  if (sig === 'projects.allProjects[].category') return ['engineering', 'earlier']
  if (sig.endsWith('.art')) return ['', 'rover', 'network']
  if (sig === 'skills.skillsFull[].items[].level') return (docs.skills?.levels || []).map((l) => l.id)
  return null
}

// Keys that hold addresses, names or settings rather than readable text: no German box, monospace.
export const TECH = new Set(['id', 'icon', 'image', 'src', 'photo', 'avatar', 'url', 'verifyUrl', 'link', 'caseStudy', 'level', 'category', 'art', 'ratio', 'email', 'cv', 'pdf', 'repo'])
export const IMAGE_KEYS = new Set(['image', 'src', 'photo', 'avatar'])
export const LONG_KEYS = new Set(['description', 'text', 'note', 'detail', 'caption', 'summary', 'intro', 'body', 'paragraphs', 'highlights', 'list'])

export const labelFor = (key) => LABELS[key] || String(key).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())
