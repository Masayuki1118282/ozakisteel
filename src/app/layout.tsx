import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SpFixedCTA from '@/components/SpFixedCTA'
import SplashScreen from '@/components/SplashScreen'

export const metadata: Metadata = {
  title: '鉄筋工事・鉄筋加工なら株式会社OZAKISTEEL｜岐阜県大垣市',
  description: '岐阜県大垣市の鉄筋工事専門業者・株式会社OZAKISTEEL。丁寧・正確・誠実な施工で東海地区のゼネコン・建設会社から信頼されています。大規模工事も対応可。無料でお見積もりをご依頼ください。',
  openGraph: {
    title: '鉄筋工事・鉄筋加工なら株式会社OZAKISTEEL｜岐阜県大垣市',
    description: '岐阜県大垣市の鉄筋工事専門業者。丁寧・正確・誠実な施工で東海地区の建設会社から信頼されています。',
    locale: 'ja_JP',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: '株式会社OZAKISTEEL',
              address: {
                '@type': 'PostalAddress',
                postalCode: '503-0104',
                addressRegion: '岐阜県',
                addressLocality: '大垣市墨俣町下宿240番地1',
                addressCountry: 'JP',
              },
              url: 'https://ozakisteel.co.jp',
              sameAs: ['https://www.instagram.com/ozakisteel/'],
            }),
          }}
        />
      </head>
      <body className="pb-16 lg:pb-0">
        <SplashScreen />
        <Header />
        <main className="pt-16 md:pt-20">{children}</main>
        <Footer />
        <SpFixedCTA />
      </body>
    </html>
  )
}
