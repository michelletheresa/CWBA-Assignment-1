'use client'
import { useState } from 'react'

export default function CodeGenerator() {
  const [title, setTitle] = useState('My Tabs')
  const [tabCount, setTabCount] = useState(3)
  const [code, setCode] = useState('')

  function buildInlineHtml() {
    const tabs = Array.from({ length: tabCount }).map((_, i) => ({
      id: `tab${i + 1}`,
      title: `Tab ${i + 1}`,
    }))
    const html = `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>${escapeHtml(
      title
    )}</title>\n</head>\n<body style="font-family: Arial, Helvetica, sans-serif; padding:20px;">\n  <h1 style="margin-bottom:8px;">${escapeHtml(
      title
    )}</h1>\n  <div id="tabs">\n    ${tabs
      .map(
        (t) =>
          `<button onclick="showTab('${t.id}')" style="margin-right:6px; padding:8px; border-radius:6px;">${t.title}</button>`
      )
      .join(
        ''
      )}\n  </div>\n  <div id="content" style="margin-top:16px; padding:12px; border:1px solid #ccc; border-radius:6px;">Content will appear here</div>\n\n  <script>\n    function showTab(id){\n      const content = document.getElementById('content');\n      content.innerText = 'You opened ' + id;\n    }\n  </script>\n</body>\n</html>`

    setCode(html)
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(code)
      alert('Copied to clipboard')
    } catch (e) {
      alert('Unable to copy, please select and copy manually')
    }
  }

  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.02)',
        padding: '12px',
        borderRadius: '8px',
        boxShadow: '0 1px 2px rgba(0,0,0,0.02)',
      }}
    >
      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ marginLeft: 8 }}
      />
      <div style={{ marginTop: 8 }}>
        <label htmlFor="tabCount">Tab count</label>
        <input
          id="tabCount"
          type="number"
          min={1}
          max={8}
          value={tabCount}
          onChange={(e) => setTabCount(Number(e.target.value))}
          style={{ marginLeft: 8, width: 80 }}
        />
        <button
          onClick={buildInlineHtml}
          style={{
            marginLeft: 12,
            background: 'transparent',
            border: '1px solid rgba(0,0,0,0.08)',
            padding: '8px',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Generate
        </button>
        <button
          onClick={copyToClipboard}
          style={{
            marginLeft: 6,
            background: 'transparent',
            border: '1px solid rgba(0,0,0,0.08)',
            padding: '8px',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          Copy code
        </button>
      </div>

      <div style={{ marginTop: 12 }}>
        <div
          role="region"
          aria-label="Generated code"
          style={{
            width: '100%',
            minHeight: '240px',
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", monospace',
            whiteSpace: 'pre',
            overflow: 'auto',
            border: '1px dashed rgba(0,0,0,0.08)',
            padding: '12px',
            borderRadius: '6px',
            background: 'rgba(0,0,0,0.02)',
          }}
        >
          {code || '// click Generate to create code'}
        </div>
      </div>
    </div>
  )
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\"/g, '&quot;')
}
