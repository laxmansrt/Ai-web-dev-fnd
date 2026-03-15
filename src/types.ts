export interface BusinessFormData {
    businessName: string
    businessType: string
    location: string
    services: string
    phone: string
    email: string
    tagline?: string
}

export interface GeneratedContent {
    hero: {
        headline: string
        subheadline: string
        cta: string
    }
    about: string
    services: { name: string; description: string }[]
    tagline: string
    seo: {
        title: string
        description: string
        keywords: string[]
    }
    callToAction: string
    whatsappMessage: string
}
