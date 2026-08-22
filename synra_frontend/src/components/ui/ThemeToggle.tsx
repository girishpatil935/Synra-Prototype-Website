import { useEffect, useState } from 'react'

type Theme = 'warm' | 'cool'
const STORAGE_KEY = 'synra-theme'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('warm')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Theme | null
    if (saved === 'warm' || saved === 'cool') {
      setTheme(saved)
      document.documentElement.setAttribute('data-theme', saved)
    }
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'warm' ? 'cool' : 'warm'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === 'warm' ? 'cool' : 'warm'} theme`}
      className="text-xs font-sans font-semibold px-3 py-2 rounded-full border border-[var(--color-text-primary)]/20 text-[var(--color-text-primary)] hover:border-[var(--color-accent-highlight)] hover:text-[var(--color-accent-highlight)] transition-colors duration-300 cursor-pointer"
    >
      {theme === 'warm' ? 'Cool' : 'Warm'}
    </button>
  )
}
