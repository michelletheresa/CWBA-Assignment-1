'use client'

export default function Footer() {
  const date = new Date().toLocaleDateString()
  return (
    <footer
      role="contentinfo"
      style={{
        padding: '12px 16px',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        fontSize: '0.9rem',
        color: '#6b7280',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>© {new Date().getFullYear()} — Michelle Theresa</div>
      <div>22586696 · {date}</div>
    </footer>
  )
}
