import { useState } from 'react'
import type { GeneratedContent, BusinessFormData } from '../types'

interface Props {
    content: GeneratedContent
    formData: BusinessFormData
    onBack: () => void
}

export default function Preview({ content, formData, onBack }: Props) {
    const [activeTab, setActiveTab] = useState<'preview' | 'seo' | 'code'>('preview')
    const [copied, setCopied] = useState(false)

    const htmlCode = generateHTML(content, formData)

    const handleCopy = () => {
        navigator.clipboard.writeText(htmlCode)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleDownload = () => {
        const blob = new Blob([htmlCode], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${formData.businessName.replace(/\s+/g, '-').toLowerCase()}-website.html`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '3rem 2rem', animation: 'fadeUp 0.6s ease' }}>
            {/* Header Row */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                    <button
                        onClick={onBack}
                        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.75rem', fontFamily: 'Cinzel, serif', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem', padding: 0 }}
                    >
                        ← Back to Form
                    </button>
                    <h2 className="heading-serif" style={{ fontSize: '2rem' }}>
                        <span className="gold-text">{formData.businessName}</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                        {formData.businessType} · {formData.location}
                    </p>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <button className="btn-secondary" onClick={handleCopy} style={{ padding: '0.6rem 1.25rem' }}>
                        {copied ? '✓ Copied!' : '⧉ Copy HTML'}
                    </button>
                    <button className="btn-primary" onClick={handleDownload} style={{ padding: '0.6rem 1.25rem' }}>
                        ↓ &nbsp; Download
                    </button>
                </div>
            </div>

            {/* Tagline Banner */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(212,175,55,0.05) 0%, rgba(212,175,55,0.1) 100%)',
                border: '1px solid var(--border)',
                borderRadius: '2px',
                padding: '1.25rem 2rem',
                marginBottom: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
            }}>
                <span style={{ color: 'var(--gold)', fontSize: '1.1rem' }}>✦</span>
                <div>
                    <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.6rem', letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>AI-Generated Tagline</p>
                    <p className="heading-serif" style={{ fontSize: '1.1rem', color: 'var(--gold)' }}>"{content.tagline}"</p>
                </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: '2rem' }}>
                {(['preview', 'seo', 'code'] as const).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            background: 'none',
                            border: 'none',
                            borderBottom: activeTab === tab ? '2px solid var(--gold)' : '2px solid transparent',
                            color: activeTab === tab ? 'var(--gold)' : 'var(--text-muted)',
                            cursor: 'pointer',
                            fontFamily: 'Cinzel, serif',
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                            padding: '0.875rem 1.5rem',
                            textTransform: 'uppercase',
                            transition: 'color 0.2s',
                            marginBottom: '-1px',
                        }}
                    >
                        {tab === 'preview' ? '◈ Preview' : tab === 'seo' ? '◇ SEO' : '{ } Code'}
                    </button>
                ))}
            </div>

            {/* Preview Tab */}
            {activeTab === 'preview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Hero */}
                    <ContentCard icon="◈" title="Hero Section">
                        <h3 className="heading-serif" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{content.hero.headline}</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>{content.hero.subheadline}</p>
                        <span className="badge">{content.hero.cta}</span>
                    </ContentCard>

                    {/* About */}
                    <ContentCard icon="◇" title="About Section">
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.9rem' }}>{content.about}</p>
                    </ContentCard>

                    {/* Services */}
                    <ContentCard icon="◆" title="Services">
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
                            {content.services.map((s, i) => (
                                <div key={i} style={{
                                    background: 'var(--surface-3)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '2px',
                                    padding: '1rem',
                                }}>
                                    <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{s.name}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{s.description}</p>
                                </div>
                            ))}
                        </div>
                    </ContentCard>

                    {/* CTA */}
                    <ContentCard icon="✦" title="Call to Action">
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>{content.callToAction}</p>
                        {formData.phone && (
                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                                <span className="badge">📞 {formData.phone}</span>
                                {formData.email && <span className="badge">✉ {formData.email}</span>}
                            </div>
                        )}
                    </ContentCard>
                </div>
            )}

            {/* SEO Tab */}
            {activeTab === 'seo' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <ContentCard icon="◈" title="SEO Title">
                        <p style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: 'var(--gold)' }}>{content.seo.title}</p>
                    </ContentCard>
                    <ContentCard icon="◇" title="Meta Description">
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7 }}>{content.seo.description}</p>
                    </ContentCard>
                    <ContentCard icon="◆" title="Keywords">
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {content.seo.keywords.map((kw, i) => (
                                <span key={i} className="badge">{kw}</span>
                            ))}
                        </div>
                    </ContentCard>
                    <ContentCard icon="✦" title="WhatsApp Message Template">
                        <div style={{ background: 'var(--surface-3)', borderRadius: '2px', padding: '1rem', border: '1px solid var(--border)' }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>{content.whatsappMessage}</p>
                        </div>
                    </ContentCard>
                </div>
            )}

            {/* Code Tab */}
            {activeTab === 'code' && (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Complete HTML file — ready to deploy</p>
                        <button className="btn-primary" onClick={handleCopy} style={{ padding: '0.5rem 1rem', fontSize: '0.65rem' }}>
                            {copied ? '✓ Copied' : '⧉ Copy'}
                        </button>
                    </div>
                    <div style={{
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        borderRadius: '2px',
                        padding: '1.5rem',
                        overflow: 'auto',
                        maxHeight: 500,
                    }}>
                        <pre style={{ color: '#a8b4c8', fontSize: '0.75rem', fontFamily: 'monospace', lineHeight: 1.7, margin: 0 }}>
                            {htmlCode}
                        </pre>
                    </div>
                </div>
            )}
        </div>
    )
}

function ContentCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
    return (
        <div className="card" style={{ padding: '1.5rem 2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <span style={{ color: 'var(--gold)', fontSize: '0.9rem' }}>{icon}</span>
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.12em', color: 'var(--gold)', textTransform: 'uppercase' }}>{title}</p>
            </div>
            {children}
        </div>
    )
}

function generateHTML(content: GeneratedContent, form: BusinessFormData): string {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${content.seo.title}</title>
  <meta name="description" content="${content.seo.description}" />
  <meta name="keywords" content="${content.seo.keywords.join(', ')}" />
  <meta property="og:title" content="${content.seo.title}" />
  <meta property="og:description" content="${content.seo.description}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; background: #0a0a0a; color: #f5f0e8; }
    .container { max-width: 1100px; margin: 0 auto; padding: 0 2rem; }
    nav { padding: 1.5rem 0; border-bottom: 1px solid rgba(212,175,55,0.15); }
    nav .inner { display: flex; justify-content: space-between; align-items: center; }
    .logo { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: #D4AF37; }
    .hero { padding: 6rem 0 5rem; text-align: center; }
    .tagline { display: inline-block; border: 1px solid rgba(212,175,55,0.3); color: #D4AF37; font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase; padding: 0.4rem 1rem; margin-bottom: 2rem; }
    h1 { font-family: 'Playfair Display', serif; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1.1; margin-bottom: 1.5rem; }
    .gold { color: #D4AF37; }
    .sub { color: #7a7060; font-size: 1.1rem; max-width: 600px; margin: 0 auto 2.5rem; line-height: 1.7; }
    .btn { display: inline-block; background: #D4AF37; color: #000; font-weight: 600; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 1rem 2.5rem; text-decoration: none; cursor: pointer; border: none; }
    .divider { height: 1px; background: linear-gradient(90deg, transparent, #D4AF37, transparent); opacity: 0.25; margin: 4rem 0; }
    .section-label { font-size: 0.65rem; color: #D4AF37; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 1rem; }
    h2 { font-family: 'Playfair Display', serif; font-size: 2.2rem; margin-bottom: 1.5rem; }
    .about p { color: #7a7060; line-height: 1.9; font-size: 1.05rem; }
    .services { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.25rem; margin-top: 2rem; }
    .service-card { background: #111; border: 1px solid rgba(212,175,55,0.15); padding: 1.5rem; }
    .service-name { color: #D4AF37; font-size: 0.75rem; letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.5rem; }
    .service-desc { color: #7a7060; font-size: 0.875rem; line-height: 1.6; }
    .cta-section { background: linear-gradient(135deg, #0d0d0d, #111); border: 1px solid rgba(212,175,55,0.2); padding: 4rem 3rem; text-align: center; margin: 4rem 0; }
    .contact-row { display: flex; justify-content: center; gap: 1.5rem; margin-top: 1.5rem; flex-wrap: wrap; }
    .contact-chip { border: 1px solid rgba(212,175,55,0.3); color: #D4AF37; font-size: 0.8rem; padding: 0.5rem 1.25rem; }
    footer { border-top: 1px solid rgba(212,175,55,0.1); padding: 2rem 0; text-align: center; color: #3a3530; font-size: 0.8rem; }
    .whatsapp-btn { position: fixed; bottom: 2rem; right: 2rem; background: #25D366; color: white; width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; text-decoration: none; box-shadow: 0 4px 20px rgba(37,211,102,0.4); z-index: 999; }
  </style>
</head>
<body>
  <nav>
    <div class="container">
      <div class="inner">
        <span class="logo">${form.businessName}</span>
        <a href="#contact" class="btn" style="padding: 0.6rem 1.5rem; font-size: 0.7rem;">Book Now</a>
      </div>
    </div>
  </nav>

  <section class="hero">
    <div class="container">
      <div class="tagline">${content.tagline}</div>
      <h1>${content.hero.headline.replace(/(\w+\s+\w+)$/, '<span class="gold">$1</span>')}</h1>
      <p class="sub">${content.hero.subheadline}</p>
      <a href="#contact" class="btn">${content.hero.cta}</a>
    </div>
  </section>

  <div class="container"><div class="divider"></div></div>

  <section class="about" style="padding: 2rem 0 4rem;">
    <div class="container">
      <p class="section-label">◇ About Us</p>
      <h2>Our Story</h2>
      <p>${content.about}</p>
    </div>
  </section>

  <div class="container"><div class="divider"></div></div>

  <section style="padding: 2rem 0 4rem;">
    <div class="container">
      <p class="section-label">◈ What We Offer</p>
      <h2>Our Services</h2>
      <div class="services">
        ${content.services.map(s => `<div class="service-card">
          <p class="service-name">${s.name}</p>
          <p class="service-desc">${s.description}</p>
        </div>`).join('\n        ')}
      </div>
    </div>
  </section>

  <div class="container">
    <div class="cta-section" id="contact">
      <p class="section-label" style="margin-bottom: 1rem;">✦ Get In Touch</p>
      <h2 style="margin-bottom: 1rem;">${content.callToAction}</h2>
      <div class="contact-row">
        ${form.phone ? `<span class="contact-chip">📞 ${form.phone}</span>` : ''}
        ${form.email ? `<span class="contact-chip">✉ ${form.email}</span>` : ''}
      </div>
      ${form.phone ? `<a href="tel:${form.phone}" class="btn" style="margin-top: 2rem; display: inline-block;">Call Us Now</a>` : ''}
    </div>
  </div>

  <footer>
    <div class="container">
      <p>© ${new Date().getFullYear()} ${form.businessName} · ${form.location}</p>
      <p style="margin-top: 0.5rem; font-size: 0.7rem; color: #2a2520;">Website generated by SiteForge AI</p>
    </div>
  </footer>

  ${form.phone ? `<a class="whatsapp-btn" href="https://wa.me/${form.phone.replace(/\D/g, '')}?text=${encodeURIComponent(content.whatsappMessage)}" target="_blank">💬</a>` : ''}
</body>
</html>`
}
