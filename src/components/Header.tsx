export default function Header() {
    return (
        <header style={{
            padding: '1.5rem 2rem',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(12px)',
        }}>
            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    width: 32, height: 32,
                    border: '1px solid var(--gold)',
                    borderRadius: '2px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.9rem',
                    color: 'var(--gold)',
                }}>
                    ✦
                </div>
                <div>
                    <span className="heading-display" style={{ fontSize: '0.9rem', color: 'var(--text)' }}>
                        SITE<span className="gold-text">FORGE</span>
                    </span>
                    <p style={{ fontSize: '0.55rem', color: 'var(--text-muted)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '1px' }}>
                        AI Website Generator
                    </p>
                </div>
            </div>

            {/* Right side */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div className="badge">
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
                    AI Active
                </div>
                <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        Powered by
                    </p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--gold)', fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}>
                        Groq · Llama 3.3
                    </p>
                </div>
            </div>
        </header>
    )
}
