// components/Header.tsx
'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import ThemeToggle from './ThemeToggle'

export default function Header({
  theme,
  setTheme,
}: {
  theme: 'light' | 'dark'
  setTheme: (t: 'light' | 'dark') => void
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const last = typeof window !== 'undefined' ? localStorage.getItem('lastTab') : null
    if (last) setActive(last)
  }, [])

  useEffect(() => {
    if (active) localStorage.setItem('lastTab', active)
  }, [active])

  return (
    <header
      role="banner"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        borderBottom: '1px solid rgba(0,0,0,0.06)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((s) => !s)}
          style={{
            background: 'transparent',
            border: '1px solid rgba(0,0,0,0.08)',
            padding: '8px',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          ☰ Menu
        </button>

        <nav
          id="site-menu"
          style={{
            display: open ? 'block' : 'none',
          }}
          aria-label="Main navigation"
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 8, display: 'flex', gap: 8 }}>
            <li>
              <Link href="/" onClick={() => setActive('/')}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setActive('/about')}>
                About
              </Link>
            </li>
            <li>
              <Link href="/escape" onClick={() => setActive('/escape')}>
                Escape Room
              </Link>
            </li>
            <li>
              <Link href="/races" onClick={() => setActive('/races')}>
                Coding Races
              </Link>
            </li>
            <li>
              <Link href="/court" onClick={() => setActive('/court')}>
                Court Room
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>
    </header>
  )
}
