export const profile = {
  name: 'Aissa Dahmani',
  handle: 'iKaelx',
  instagram: '@techwithaissa',
  title: 'AI Engineer · Writer · Chess Player',
  education: 'Computer Science student at UMBB (Algeria)',
  tagline: 'Learn it. Build it. Share it.',
  shortBio: 'AI engineer and CS student turning ideas into working intelligent systems.',
  bio: 'AI engineer and CS student who turns ideas into working intelligent systems. I write about AI and computer science to make hard ideas simple, teach other students, and play chess. Chess shapes how I solve problems: look a few moves ahead, evaluate honestly, and treat blunders as data.',
  github: 'https://github.com/iKaelx',
  linkedin: 'https://www.linkedin.com/in/aissa-dahmani-the-genius/',
  instagramUrl: 'https://instagram.com/techwithaissa',
  email: 'TODO_EMAIL',
  cvUrl: '/cv.pdf',
  location: 'Algeria',
  githubFallback: { repos: 12, followers: 48, stars: 31 },
}

/** False while `email` still holds its TODO_ placeholder, so the UI can leave it out instead of showing it. */
export const hasEmail = !profile.email.startsWith('TODO_')
