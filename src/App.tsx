import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function App() {
  const [showGuide, setShowGuide] = useState(false)
  return (
    <div className="app">
      <header className="app-header">
        <span className="brand">App Starter</span>
      </header>
      <main className="content">
        <p className="eyebrow">Workspace</p>
        <h1>Your app starts here</h1>
        <p>Replace this screen with your first feature.</p>
        <Button className="mt-6" onClick={() => setShowGuide(!showGuide)} aria-expanded={showGuide}>
          {showGuide ? 'Hide setup guide' : 'Show setup guide'}
        </Button>
        {showGuide && (
          <section className="mt-4" aria-label="Setup guide">
            <p>Read README.md and AGENTS.md for setup and development commands.</p>
          </section>
        )}
      </main>
    </div>
  )
}
