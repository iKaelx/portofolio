import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, ExternalLink, Star } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { RepoCover } from '@/components/ui/RepoCover'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'

type Repo = {
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  pushed_at: string
  html_url: string
  homepage: string | null
  fork: boolean
  topics?: string[]
}

const INITIAL = 6
const formatDate = (value: string) => new Date(value).toLocaleDateString('en', { month: 'short', year: 'numeric' })
/** "my-cool_repo" -> "my cool repo" for display. The raw name stays in the cover label. */
const title = (name: string) => name.replace(/[-_]+/g, ' ').trim()

export function Projects() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState('All')
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    fetch('https://api.github.com/users/iKaelx/repos?per_page=100&sort=pushed')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub unavailable'))))
      .then((data: Repo[]) =>
        // Hide forks and the profile README repository: neither is a project.
        setRepos(data.filter((repo) => !repo.fork && repo.name.toLowerCase() !== 'ikaelx')),
      )
      .catch(() => setRepos([]))
      .finally(() => setLoading(false))
  }, [])

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    repos.forEach((repo) => repo.language && counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1))
    return ['All', ...[...counts].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name]) => name)]
  }, [repos])

  const filtered = repos.filter((repo) => language === 'All' || repo.language === language)
  const visible = showAll ? filtered : filtered.slice(0, INITIAL)

  return (
    <Section id="projects" title="Projects" subtitle="Things I've built, pulled live from my GitHub." glyph="r">
      {languages.length > 2 && (
        <div className="tabs" role="group" aria-label="Filter projects by language">
          {languages.map((name) => (
            <button key={name} className="tab" aria-pressed={language === name} onClick={() => { setLanguage(name); setShowAll(false) }}>
              {name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="project-grid" aria-hidden="true">
          {[0, 1, 2].map((value) => <div className="project-card skeleton" key={value} />)}
        </div>
      ) : visible.length ? (
        <ul className="project-grid">
          {visible.map((repo) => (
            <li className="project-card" key={repo.name}>
              <RepoCover name={repo.name} language={repo.language} />
              <div className="project-body">
                <h3 className="project-title">
                  <a className="project-link" href={repo.html_url} target="_blank" rel="noreferrer">{title(repo.name)}</a>
                </h3>
                <p className="project-desc">{repo.description || 'A public repository on GitHub.'}</p>
                {!!repo.topics?.length && (
                  <ul className="project-tags">
                    {repo.topics.slice(0, 3).map((topic) => <li key={topic}>{topic}</li>)}
                  </ul>
                )}
                <div className="project-foot">
                  <span className="mono"><Star size={13} /> {repo.stargazers_count}</span>
                  <span className="mono">{formatDate(repo.pushed_at)}</span>
                  <span className="project-go"><BrandIcon brand="github" width={15} height={15} /> View <ArrowUpRight size={15} /></span>
                </div>
                {repo.homepage && /^https?:\/\//.test(repo.homepage) && (
                  <a className="project-demo" href={repo.homepage} target="_blank" rel="noreferrer">
                    Live demo <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="fallback">
          I couldn't load the repository list right now. You can see everything on{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
      )}

      {!loading && filtered.length > INITIAL && (
        <div className="more-row">
          <button className="btn btn-quiet" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll}>
            {showAll ? 'Show fewer' : `Show all ${filtered.length} projects`}
          </button>
        </div>
      )}
    </Section>
  )
}
