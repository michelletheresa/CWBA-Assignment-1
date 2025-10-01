// components/ThemeToggle.tsx
'use client'
import React from 'react'

export default function ThemeToggle({
  theme,
  setTheme,
}: {
  theme: 'light' | 'dark'
  setTheme: (t: 'light' | 'dark') => void
}) {
  return (
    <div>
      <label htmlFor="theme-toggle" style={{ marginRight: 8 }}>
        Theme
      </label>
      <button
        id="theme-toggle"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        style={{
          marginLeft: 8,
          background: 'transparent',
          border: '1px solid rgba(0,0,0,0.08)',
          padding: '8px',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
        aria-pressed={theme === 'dark'}
      >
        {theme === 'dark' ? '🌙 Dark' : '🌞 Light'}
      </button>
    </div>
  )
}
