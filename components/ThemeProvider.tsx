'use client'
import { ReactNode, useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null
    if (saved) setTheme(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  const colors =
    theme === 'dark'
      ? {
          background: '#0b1220',
          color: '#e6eef8',
        }
      : {
          background: '#ffffff',
          color: '#111827',
        }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.background,
        color: colors.color,
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
        lineHeight: 1.5,
      }}
    >
      {/* Student number badge */}
      <div
        aria-hidden="false"
        style={{
          position: 'fixed',
          top: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontWeight: 600,
          background: 'rgba(0,0,0,0.06)',
          padding: '6px 8px',
          borderRadius: '6px',
          zIndex: 1000,
        }}
      >
        22586696
      </div>

      {/* Header + pass theme props */}
      <Header theme={theme} setTheme={setTheme} />

      <main id="main-content" style={{ padding: '20px' }}>
        {children}
      </main>

      <Footer />
    </div>
  )
}
