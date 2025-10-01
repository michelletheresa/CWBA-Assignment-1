'use client'
import CodeGenerator from '../components/CodeGenerator'
import Breadcrumbs from '../components/Breadcrumbs'

export default function Home() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }]} />
      <h1>Home — HTML5 + JS Generator</h1>
      <p className="muted">
        Use the controls below to create HTML output (inline CSS + JS). Copy and
        paste into a file named <code>Hello.html</code>.
      </p>
      <section style={{ marginTop: 16 }}>
        <CodeGenerator />
      </section>
    </div>
  )
}
