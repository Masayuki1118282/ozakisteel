import type { Metadata } from 'next'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: 'アクセス | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELへのアクセス。〒503-0104 岐阜県大垣市墨俣町下宿240番地1。',
}

export default function AccessPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">Access</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            アクセス
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Info */}
            <ScrollReveal>
              <p className="section-subtitle">Location</p>
              <h2 className="section-title mb-8">所在地</h2>
              <address className="not-italic space-y-4 text-steel-600">
                <div>
                  <p className="text-xs text-gold font-bold tracking-widest uppercase mb-1">Address</p>
                  <p className="font-bold text-navy text-lg">株式会社OZAKISTEEL</p>
                  <p>〒503-0104</p>
                  <p>岐阜県大垣市墨俣町下宿240番地1</p>
                </div>
                <div>
                  <p className="text-xs text-gold font-bold tracking-widest uppercase mb-1">Business Hours</p>
                  <p>平日 9:00〜18:00</p>
                </div>
                <div>
                  <p className="text-xs text-gold font-bold tracking-widest uppercase mb-1">SNS</p>
                  <a
                    href="https://www.instagram.com/ozakisteel/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold hover:underline"
                  >
                    Instagram: @ozakisteel
                  </a>
                </div>
              </address>
            </ScrollReveal>

            {/* Map */}
            <ScrollReveal>
              <div className="rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3253.4!2d136.6!3d35.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z5bKQ5bKQ55S6T1pBS0lTVEVFTA!5e0!3m2!1sja!2sjp!4v1234567890!5m2!1sja!2sjp&q=岐阜県大垣市墨俣町下宿240番地1"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="株式会社OZAKISTEEL 所在地マップ"
                />
              </div>
              <div className="mt-4 text-center">
                <a
                  href="https://maps.google.com/?q=岐阜県大垣市墨俣町下宿240番地1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline border-navy text-navy hover:bg-navy hover:text-white inline-block text-sm py-3 px-6"
                >
                  Google マップで開く
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
