import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Modal } from '@/components/ui/Modal'
import { Section } from '@/components/ui/Section'
import { projects, type Project } from '@/data/projects'
import { profile } from '@/data/profile'

type Repo = {
  name: string
  description: string | null
  language: string | null
  stargazers_count: number
  updated_at: string
  html_url: string
}

const categories = ['All', ...new Set(projects.map((project) => project.category))]
const formatDate = (value: string) => new Date(value).toLocaleDateString('en', { month: 'short', year: 'numeric' })

export function Projects() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const [repos, setRepos] = useState<Repo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://api.github.com/users/iKaelx/repos?sort=updated&per_page=6')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('GitHub unavailable'))))
      .then((data: Repo[]) => setRepos(data))
      .catch(() => setRepos([]))
      .finally(() => setLoading(false))
  }, [])

  const visible = projects.filter((project) => filter === 'All' || project.category === filter)
  const internalDemo = selected?.demoUrl.startsWith('#')

  return (
    <Section id="projects" index="02" label="Projects" title="Selected work">
      <div className="tabs" role="group" aria-label="Filter projects">
        {categories.map((name) => (
          <button key={name} className="tab" aria-pressed={filter === name} onClick={() => setFilter(name)}>
            {name}
          </button>
        ))}
      </div>

      <ol className="work-list">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((project, index) => (
            <motion.li
              key={project.title}
              className="work-item"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <span className="work-num">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="work-title">
                  <button className="work-open" onClick={() => setSelected(project)} aria-label={`Open case study: ${project.title}`}>
                    {project.title}
                  </button>
                </h3>
                <p className="work-pitch">{project.pitch}</p>
              </div>
              <div className="work-meta">
                <span className="work-tags">{project.stack.join(' / ')}</span>
                <span className="work-metrics">{project.metrics.join(' · ')}</span>
              </div>
              <ArrowUpRight className="work-arrow" size={20} aria-hidden="true" />
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>

      <div className="repos">
        <div className="repos-head">
          <h3>More on GitHub</h3>
          <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">All repositories <ArrowUpRight size={15} /></a>
        </div>
        {loading ? (
          <div className="repo-list" aria-hidden="true">
            {[0, 1, 2].map((value) => <div className="repo-skeleton" key={value} />)}
          </div>
        ) : repos.length ? (
          <div className="repo-list">
            {repos.map((repo) => (
              <a key={repo.name} href={repo.html_url} target="_blank" rel="noreferrer" className="repo-row">
                <div>
                  <div className="repo-name">{repo.name}</div>
                  <div className="repo-desc">{repo.description || 'Public repository'}</div>
                </div>
                <span className="mono">{repo.language || 'Code'}</span>
                <span className="mono">★ {repo.stargazers_count}</span>
                <span className="mono">{formatDate(repo.updated_at)}</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="fallback">
            The GitHub list is unavailable right now. You can browse everything on{' '}
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
          </p>
        )}
      </div>

      <Modal open={!!selected} title={selected?.title || 'Project case study'} onClose={() => setSelected(null)}>
        {selected && (
          <div>
            <p className="eyebrow">Case study · {selected.category}</p>
            <h3 className="case-title">{selected.title}</h3>
            <p className="case-pitch">{selected.pitch}</p>
            <dl className="case-grid">
              <div><dt className="eyebrow">Problem</dt><dd>{selected.problem}</dd></div>
              <div><dt className="eyebrow">Approach</dt><dd>{selected.approach}</dd></div>
              <div><dt className="eyebrow">Stack</dt><dd>{selected.stack.join(' · ')}</dd></div>
              <div><dt className="eyebrow">Results</dt><dd>{selected.metrics.join(' · ')}</dd></div>
              <div><dt className="eyebrow">Next</dt><dd>{selected.next}</dd></div>
            </dl>
            <div className="case-actions">
              <a className="btn btn-primary" href={selected.repoUrl} target="_blank" rel="noreferrer">
                <BrandIcon brand="github" width={16} height={16} /> Repository
              </a>
              <a
                className="btn btn-quiet"
                href={selected.demoUrl}
                {...(internalDemo ? { onClick: () => setSelected(null) } : { target: '_blank', rel: 'noreferrer' })}
              >
                {internalDemo ? 'Ask for a demo' : <>Live demo <ExternalLink size={15} /></>}
              </a>
            </div>
          </div>
        )}
      </Modal>
    </Section>
  )
}
