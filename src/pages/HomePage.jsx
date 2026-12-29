import { Hero } from '../sections/Hero.jsx'
import { About } from '../sections/About.jsx'
import { Education } from '../sections/Education.jsx'
import { Research } from '../sections/Research.jsx'
import { Projects } from '../sections/Projects.jsx'
import { Leadership } from '../sections/Leadership.jsx'
import { Skills } from '../sections/Skills.jsx'
import { Achievements } from '../sections/Achievements.jsx'
import { OffClockTeaser } from '../sections/OffClockTeaser.jsx'
import { Contact } from '../sections/Contact.jsx'

// The home page, top to bottom. To reorder sections, move these lines (and the menu order in content/menu.json).
// To hide a section, delete or comment out its line.
export function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Education />
      <Research />
      <Projects />
      <Leadership />
      <Skills />
      <Achievements />
      <OffClockTeaser />
      <Contact />
    </>
  )
}
