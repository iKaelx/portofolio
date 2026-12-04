import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, Star } from 'lucide-react'
import { Glyph } from '@/components/ui/Glyph'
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

const formatDate = (value: string) => new Date(value).toLocaleDateString('en', { month: 'short', year: 'numeric' })
/** "my-cool_repo" -> "my cool repo" for display. The raw name stays in the cover label. */
const title = (name: string) => name.replace(/[-_]+/g, ' ').trim()

export function Projects() {
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState('All')
  const [selected, setSelected] = useState(0)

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
  const current = filtered[Math.min(selected, filtered.length - 1)]

  return (
    <Section id="projects" title="Projects" subtitle="Things I've built, pulled live from my GitHub.">
      {languages.length > 2 && (
        <div className="tabs" role="group" aria-label="Filter projects by language">
          {languages.map((name) => (
            <button key={name} className="tab" aria-pressed={language === name} onClick={() => { setLanguage(name); setSelected(0) }}>
              {name}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <div className="inventory skeleton" aria-hidden="true" />
      ) : current ? (
        <div className="inventory">
          <ul className="inv-list" aria-label="Repositories">
            {filtered.map((repo, index) => (
              <li key={repo.name}>
                <button className="inv-item" aria-pressed={repo === current} onClick={() => setSelected(index)}>
                  <span className="inv-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="inv-name">{title(repo.name)}</span>
                  <span className="inv-lang">{repo.language ?? ''}</span>
                </button>
              </li>
            ))}
          </ul>

          <article className="inv-detail paper" aria-live="polite">
            <RepoCover name={current.name} />
            <p className="eyebrow">{current.language ?? 'Repository'} · {formatDate(current.pushed_at)}</p>
            <h3 className="inv-title">{title(current.name)}</h3>
            <p className="inv-desc">{current.description || 'A public repository on GitHub.'}</p>
            {!!current.topics?.length && (
              <ul className="project-tags">
                {current.topics.slice(0, 4).map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            )}
            <div className="inv-foot">
              <span className="stars"><Star size={14} /> {current.stargazers_count}</span>
              <a className="btn btn-primary" href={current.html_url} target="_blank" rel="noreferrer">
                <Glyph kind="x" />Open repository
              </a>
              {current.homepage && /^https?:\/\//.test(current.homepage) && (
                <a className="inv-demo" href={current.homepage} target="_blank" rel="noreferrer">
                  Live demo <ExternalLink size={13} />
                </a>
              )}
            </div>
          </article>
        </div>
      ) : (
        <p className="fallback">
          I couldn't load the repository list right now. You can see everything on{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
        </p>
      )}
    </Section>
  )
}
