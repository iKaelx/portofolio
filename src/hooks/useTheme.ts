import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()

/** The theme is applied to <html> by an inline script in index.html before first paint. */
function read(): Theme {
  const current = document.documentElement.dataset.theme
  if (current === 'dark' || current === 'light') return current
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function write(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try { localStorage.setItem('theme', theme) } catch { /* Storage can be unavailable. */ }
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Shared across every component, so the navbar and the command palette never disagree. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, (): Theme => 'light')
  return { theme, toggle: () => write(theme === 'dark' ? 'light' : 'dark') }
}
