import { Box, Code, Cpu, Facebook, GraduationCap, Instagram, Linkedin, Mail, Medal, MessageCircle, Network, Sigma, Trophy, Languages, IdCard, FlaskConical, Cog, Wrench, Coffee, PenTool, Gauge, Atom, Activity, Route, Terminal, ClipboardList, BookOpen, Clapperboard, Music, Bot, Brain, Users, Layers, Flame } from 'lucide-react'
import { RoverArt, NetworkArt } from './Art.jsx'

// Icon names you can use in the content files. The left side is the name you write
// (for example icon: 'trophy'); the right side is the icon from lucide.dev/icons.
// To add one: import it from 'lucide-react' above and add a name: Icon pair.

// profile.js socials
export const socialIcons = { linkedin: Linkedin, whatsapp: MessageCircle, facebook: Facebook, instagram: Instagram }

// skills.js groups
export const skillIcons = { cad: Box, sim: Sigma, code: Code, systems: Network }

// achievements.js
export const awardIcons = { trophy: Trophy, medal: Medal, code: Cpu }

// projects.js art (drawings)
export const arts = { rover: RoverArt, network: NetworkArt }

// menu.js
export const navIcons = { about: IdCard, research: FlaskConical, projects: Cog, leadership: Users, skills: Wrench, achievements: Trophy, education: GraduationCap, life: Coffee, contact: Mail }

// skills.js skillsFull items
export const skillItemIcons = { box: Box, pen: PenTool, cog: Cog, gauge: Gauge, atom: Atom, sigma: Sigma, network: Network, activity: Activity, bot: Bot, route: Route, brain: Brain, code: Code, terminal: Terminal, users: Users, clipboard: ClipboardList, languages: Languages }

// research.js
export const researchIcons = { bot: Bot, brain: Brain, layers: Layers, flame: Flame }

// offClock.js favourites
export const favIcons = { book: BookOpen, film: Clapperboard, music: Music }
