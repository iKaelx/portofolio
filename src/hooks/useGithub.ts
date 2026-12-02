import { useEffect, useState } from 'react'

export type GithubData = { repos: number; followers: number; stars: number }

export function useGithub() {
  const [data, setData] = useState<GithubData | null>(null)
  useEffect(() => {
    let active = true
    try {
      const cached = sessionStorage.getItem('github-live')
      if (cached) {
        const value = JSON.parse(cached) as { data: GithubData; time: number }
        if (Date.now() - value.time < 10 * 60 * 1000) {
          window.queueMicrotask(() => setData(value.data))
        }
      }
    } catch { /* Ignore cache errors. */ }
    fetch('https://api.github.com/users/iKaelx')
      .then((res) => res.ok ? res.json() : Promise.reject(new Error('GitHub unavailable')))
      .then(async (user: { public_repos: number; followers: number }) => {
        const repos = await fetch('https://api.github.com/users/iKaelx/repos?per_page=100')
          .then((res) => res.ok ? res.json() : Promise.reject(new Error('Repos unavailable')))
        const stars = (repos as { stargazers_count: number }[]).reduce((sum, repo) => sum + repo.stargazers_count, 0)
        const next = { repos: user.public_repos, followers: user.followers, stars }
        if (active) setData(next)
        try { sessionStorage.setItem('github-live', JSON.stringify({ data: next, time: Date.now() })) } catch { /* Ignore cache errors. */ }
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [])
  return data
}
