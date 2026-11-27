import type { Metadata } from 'next'
import WebDesignQuestions from '@/components/WebDesignQuestions'

const title = 'ホームページ制作の費用相場・期間・選び方｜よくある質問 | BEEDS'
const description =
  'ホームページ制作の費用相場と内訳、制作期間、キャンペーンサイトやLPの相場、リニューアルの進め方、制作会社の選び方まで。東京のデザインスタジオBEEDSがお答えします。'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/ja/web-design/questions/',
    languages: { en: '/web-design/questions/', ja: '/ja/web-design/questions/', 'x-default': '/web-design/questions/' },
  },
  openGraph: {
    title,
    description,
    url: '/ja/web-design/questions/',
    siteName: 'BEEDS',
    images: [{ url: '/og/beeds-og-sticker.png', width: 1200, height: 630, alt: 'BEEDS' }],
    locale: 'ja_JP',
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
  return <WebDesignQuestions lang="ja" />
}
