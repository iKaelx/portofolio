import type { SVGProps } from 'react'

type Brand = 'github' | 'linkedin' | 'instagram'
export function BrandIcon({ brand, ...props }: SVGProps<SVGSVGElement> & { brand: Brand }) {
  if (brand === 'github') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M12 2A10 10 0 0 0 8.84 21.49c.5.09.68-.22.68-.48v-1.69c-2.78.61-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.8c.85 0 1.69.11 2.49.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
  if (brand === 'linkedin') return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M5.2 7.9H1.8V22h3.4V7.9ZM3.5 2A2 2 0 1 0 3.5 6a2 2 0 0 0 0-4Zm7.1 5.9H7.3V22h3.3v-7c0-1.9.36-3.74 2.72-3.74 2.33 0 2.36 2.18 2.36 3.86V22h3.32v-7.8c0-3.83-.82-6.78-5.3-6.78-2.15 0-3.59 1.18-4.18 2.3h-.06V7.9h.06Z"/></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
}
