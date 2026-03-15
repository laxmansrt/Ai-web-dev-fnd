import { useState } from 'react'
import InputForm from './components/InputForm'
import Preview from './components/Preview'
import Header from './components/Header'
import type { BusinessFormData, GeneratedContent } from './types'

type AppState = 'form' | 'loading' | 'preview'

export default function App() {
  const [state, setState] = useState<AppState>('form')
  const [formData, setFormData] = useState<BusinessFormData | null>(null)
  const [generated, setGenerated] = useState<GeneratedContent | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async (data: BusinessFormData) => {
    setFormData(data)
    setState('loading')
    setError(null)

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Generation failed')
      }

      const result: GeneratedContent = await res.json()
      setGenerated(result)
      setState('preview')
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Something went wrong'
      setError(message)
      setState('form')
    }
  }

  const handleBack = () => {
    setState('form')
    setGenerated(null)
    setError(null)
  }

  return (
    <div className="noise" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1 }}>
        {state === 'form' && (
          <InputForm
            onSubmit={handleGenerate}
            initialData={formData}
            error={error}
          />
        )}
        {state === 'loading' && <LoadingScreen businessName={formData?.businessName} />}
        {state === 'preview' && generated && formData && (
          <Preview
            content={generated}
            formData={formData}
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  )
}

function LoadingScreen({ businessName }: { businessName?: string }) {
  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2rem',
      padding: '2rem',
    }}>
      {/* Animated Gold Ring */}
      <div style={{ position: 'relative', width: 80, height: 80 }}>
        <div style={{
          position: 'absolute', inset: 0,
          borderRadius: '50%',
          border: '1px solid rgba(212,175,55,0.15)',
        }} />
        <div style={{
          position: 'absolute', inset: 4,
          borderRadius: '50%',
          border: '2px solid transparent',
          borderTopColor: 'var(--gold)',
          animation: 'spin-slow 1s linear infinite',
        }} />
        <div style={{
          position: 'absolute', inset: 12,
          borderRadius: '50%',
          border: '1px solid transparent',
          borderTopColor: 'rgba(212,175,55,0.4)',
          animation: 'spin-slow 1.5s linear infinite reverse',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.25rem',
        }}>✦</div>
      </div>

      <div style={{ textAlign: 'center', maxWidth: 360 }}>
        <p className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
          Crafting your website
        </p>
        {businessName && (
          <p style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.1em' }}>
            {businessName}
          </p>
        )}
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
          Our AI is generating premium content, SEO tags, and your business tagline…
        </p>
      </div>

      <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.5rem' }}>
        {['About', 'Services', 'Hero', 'SEO'].map((label, i) => (
          <div key={label} className="badge" style={{
            opacity: 0,
            animation: `fadeUp 0.4s ease ${i * 0.15}s forwards`,
          }}>
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
