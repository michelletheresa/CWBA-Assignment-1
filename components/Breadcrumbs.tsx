'use client'
import Link from 'next/link'

export default function Breadcrumbs({ items }: { items: {label:string, href:string}[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        fontSize: '0.85rem',
        color: '#6b7280',
        marginBottom: '12px',
      }}
    >
      {items.map((it, idx) => (
        <span key={idx}>
          {idx > 0 && ' / '}
          {idx < items.length - 1 ? (
            <Link href={it.href}>{it.label}</Link>
          ) : (
            <span aria-current="page">{it.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
