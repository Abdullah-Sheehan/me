// Collects every content file and picks the text for the current language.
// You normally never need to edit this file: edit the .json files next to it, or use the admin dashboard.
import { getLang, setUi } from '../i18n.js'
import profileFile from './profile.json'
import menuFile from './menu.json'
import aboutFile from './about.json'
import researchFile from './research.json'
import projectsFile from './projects.json'
import leadershipFile from './leadership.json'
import skillsFile from './skills.json'
import achievementsFile from './achievements.json'
import educationFile from './education.json'
import offClockFile from './offClock.json'
import caseStudyFile from './caseStudy.json'
import sectionsFile from './sections.json'

let all = {
  ...profileFile, ...menuFile, ...aboutFile, ...researchFile, ...projectsFile, ...leadershipFile,
  ...skillsFile, ...achievementsFile, ...educationFile, ...offClockFile, ...caseStudyFile, ...sectionsFile,
}

// { en: '...', de: '...' } becomes the text for the chosen language (English when German is missing).
const isPair = (v) => v && typeof v === 'object' && !Array.isArray(v) && 'en' in v && Object.keys(v).every((k) => k === 'en' || k === 'de')
function pick(v, lang) {
  if (isPair(v)) return lang === 'de' && v.de != null ? v.de : v.en
  if (Array.isArray(v)) return v.map((x) => pick(x, lang))
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, lang)]))
  return v
}

export let profile, socials, nav, about, research, projects, allProjects, leadership, earlier, skills, skillsFull, levels,
  achievements, highlights, certifications, education, offClock, caseStudy, sections

// Swap in content saved from the admin dashboard (one entry per content file, e.g. { about: { about: ... } }).
export function setRemoteContent(files) {
  const { ui: uiFile, ...rest } = files
  for (const f of Object.values(rest)) all = { ...all, ...f }
  if (uiFile?.ui) setUi(uiFile.ui)
  applyLang()
}

export function applyLang(lang = getLang()) {
  const d = (k) => pick(all[k], lang)
  profile = d('profile'); socials = d('socials'); nav = d('nav'); about = d('about'); research = d('research')
  projects = d('projects'); allProjects = d('allProjects'); leadership = d('leadership'); earlier = d('earlier')
  skills = d('skills'); skillsFull = d('skillsFull'); levels = d('levels'); achievements = d('achievements')
  highlights = d('highlights'); certifications = d('certifications'); education = d('education')
  offClock = d('offClock'); caseStudy = d('caseStudy'); sections = d('sections')
}
applyLang()
