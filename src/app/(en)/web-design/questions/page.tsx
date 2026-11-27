import type { Metadata } from 'next'
import WebDesignQuestions from '@/components/WebDesignQuestions'

const title = 'Website Cost, Timeline and Ownership: Questions Answered | BEEDS'
const description =
  'How much a website costs, how long it takes, what a campaign microsite is, and what you should own at the end. Straight answers from a Tokyo and New York design studio.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/web-design/questions/',
    languages: { en: '/web-design/questions/', ja: '/ja/web-design/questions/', 'x-default': '/web-design/questions/' },
  },
  openGraph: {
    title,
    description,
    url: '/web-design/questions/',
    siteName: 'BEEDS',
    images: [{ url: '/og/beeds-og-sticker.png', width: 1200, height: 630, alt: 'BEEDS' }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/beeds-og-sticker.png'],
  },
}

export default function Page() {
  return <WebDesignQuestions lang="en" />
}
