import { useState } from 'react'
import type { BusinessFormData } from '../types'

const BUSINESS_TYPES = [
    'Salon & Beauty', 'Gym & Fitness', 'Restaurant & Café', 'Clinic & Healthcare',
    'Boutique & Fashion', 'Real Estate', 'Coaching & Education', 'Photography',
    'Interior Design', 'Bakery & Sweets', 'Law Firm', 'Chartered Accountant', 'Other',
]

interface Props {
    onSubmit: (data: BusinessFormData) => void
    initialData?: BusinessFormData | null
    error?: string | null
}

export default function InputForm({ onSubmit, initialData, error }: Props) {
    const [form, setForm] = useState<BusinessFormData>(initialData || {
        businessName: '',
        businessType: '',
        location: '',
        services: '',
        phone: '',
        email: '',
        tagline: '',
    })

    const set = (key: keyof BusinessFormData) => (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => setForm(prev => ({ ...prev, [key]: e.target.value }))

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!form.businessName || !form.businessType || !form.location || !form.services) return
        onSubmit(form)
    }

    const isValid = form.businessName && form.businessType && form.location && form.services

    return (
        <div style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '4rem 2rem',
            animation: 'fadeUp 0.6s ease',
        }}>
            {/* Hero Text */}
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <div className="badge" style={{ margin: '0 auto 1.5rem' }}>
                    ✦ &nbsp; AI-Powered &nbsp; ✦
                </div>
                <h1 className="heading-serif" style={{
                    fontSize: 'clamp(2rem, 5vw, 3.25rem)',
                    marginBottom: '1rem',
                    lineHeight: 1.15,
                }}>
                    Generate a{' '}
                    <span className="gold-text">Premium Website</span>
                    <br />for Your Business
                </h1>
                <p style={{ color: 'var(--text-muted)', maxWidth: 480, margin: '0 auto', fontSize: '0.95rem' }}>
                    Fill in your business details. Our AI will craft a complete homepage — hero, about, services, SEO tags, and your perfect tagline.
                </p>
            </div>

            <div className="divider" style={{ marginBottom: '3rem' }} />

            {/* Error */}
            {error && (
                <div style={{
                    background: 'rgba(239,68,68,0.08)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    borderRadius: '2px',
                    padding: '0.875rem 1.25rem',
                    marginBottom: '2rem',
                    color: '#fca5a5',
                    fontSize: '0.85rem',
                    display: 'flex',
                    gap: '0.5rem',
                    alignItems: 'center',
                }}>
                    <span>⚠</span> {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                {/* Row 1 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <Field label="Business Name *" hint="e.g. Glow Beauty Studio">
                        <input
                            className="input-field"
                            placeholder="Your Business Name"
                            value={form.businessName}
                            onChange={set('businessName')}
                            required
                        />
                    </Field>

                    <Field label="Business Type *">
                        <select
                            className="input-field"
                            value={form.businessType}
                            onChange={set('businessType')}
                            required
                            style={{ cursor: 'pointer' }}
                        >
                            <option value="">Select a category</option>
                            {BUSINESS_TYPES.map(t => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </Field>
                </div>

                {/* Row 2 */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <Field label="City / Location *" hint="e.g. Bangalore, Karnataka">
                        <input
                            className="input-field"
                            placeholder="City, State"
                            value={form.location}
                            onChange={set('location')}
                            required
                        />
                    </Field>

                    <Field label="Your Tagline" hint="Optional — we'll generate one if blank">
                        <input
                            className="input-field"
                            placeholder="e.g. Where Beauty Meets Art"
                            value={form.tagline}
                            onChange={set('tagline')}
                        />
                    </Field>
                </div>

                {/* Services */}
                <div style={{ marginBottom: '1.5rem' }}>
                    <Field label="Services Offered *" hint="List your main services, separated by commas">
                        <textarea
                            className="input-field"
                            placeholder="e.g. Hair Cut, Facial, Bridal Makeup, Nail Art, Spa"
                            value={form.services}
                            onChange={set('services')}
                            required
                            rows={3}
                            style={{ resize: 'vertical', minHeight: 90 }}
                        />
                    </Field>
                </div>

                {/* Row 3 — Contact */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
                    <Field label="Phone Number" hint="Will appear in the website CTA">
                        <input
                            className="input-field"
                            placeholder="+91 98765 43210"
                            value={form.phone}
                            onChange={set('phone')}
                            type="tel"
                        />
                    </Field>

                    <Field label="Email Address">
                        <input
                            className="input-field"
                            placeholder="hello@yourbusiness.com"
                            value={form.email}
                            onChange={set('email')}
                            type="email"
                        />
                    </Field>
                </div>

                <div className="divider" style={{ marginBottom: '2.5rem' }} />

                {/* Submit */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!isValid}
                        style={{ fontSize: '0.72rem', padding: '1rem 3rem', position: 'relative', zIndex: 1 }}
                    >
                        <span style={{ position: 'relative', zIndex: 1 }}>✦ &nbsp; Generate My Website &nbsp; ✦</span>
                    </button>
                </div>

                <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>
                    Powered by OpenAI GPT-4o · Generation takes ~10 seconds
                </p>
            </form>

            {/* Features */}
            <div style={{ marginTop: '4rem' }}>
                <div className="divider" style={{ marginBottom: '2.5rem' }} />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
                    {[
                        { icon: '◈', label: 'Hero Section', desc: 'Captivating headline and sub-text' },
                        { icon: '◇', label: 'SEO Optimized', desc: 'Meta title, description & keywords' },
                        { icon: '✦', label: 'AI Tagline', desc: 'Unique, memorable business tagline' },
                    ].map(f => (
                        <div key={f.label} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                            <div style={{ fontSize: '1.2rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>{f.icon}</div>
                            <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.1em', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>{f.label}</p>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
    return (
        <div>
            <label className="input-label">{label}</label>
            {children}
            {hint && <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '0.3rem' }}>{hint}</p>}
        </div>
    )
}
