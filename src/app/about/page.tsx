import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: '私たちについて | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELは「丁寧に、正確に、誠実に」をモットーに岐阜県大垣市を拠点に東海地区で活動する鉄筋工事専門業者です。',
}

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">About</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            私たちについて
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">Our Mission</p>
            <h2 className="section-title mb-8">企業理念</h2>
            <div className="w-16 h-0.5 bg-gold mb-10" />
            <blockquote className="text-2xl md:text-3xl font-bold text-navy mb-8 leading-relaxed" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              「誠実な仕事が信頼をつくる」
            </blockquote>
            <p className="text-steel-500 leading-relaxed text-lg">
              一つひとつの現場に真摯に向き合い、品質と納期、安全管理を徹底することで、
              お客様と長く続く信頼関係を築いていきます。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle text-center">Our Values</p>
            <h2 className="section-title text-center mb-14">私たちが大切にしていること</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                label: '丁寧に',
                title: 'Carefully',
                desc: '一本の鉄筋、一つの接合部にも手を抜かない。丁寧な仕事こそが建物の安全を守ると信じています。',
              },
              {
                label: '正確に',
                title: 'Precisely',
                desc: '設計図の寸法通りに、ミリ単位の精度で施工。正確さがなければ、どれだけ早くても価値はないと考えます。',
              },
              {
                label: '誠実に',
                title: 'Sincerely',
                desc: '納期・安全・コスト。約束したことは必ず守る。誠実であることが私たちの存在意義です。',
              },
            ].map((v) => (
              <ScrollReveal key={v.label}>
                <div className="bg-white rounded-lg p-8 shadow-sm text-center">
                  <p className="text-gold font-bold text-xs tracking-widest uppercase mb-2">{v.title}</p>
                  <h3 className="text-2xl font-bold text-navy mb-4">{v.label}</h3>
                  <p className="text-steel-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">Why Choose Us</p>
            <h2 className="section-title mb-14">OZAKISTEELが選ばれる理由</h2>
          </ScrollReveal>
          <div className="space-y-12">
            {[
              {
                num: '01',
                title: '岐阜県知事建設業許可取得',
                desc: '建設業法に基づく岐阜県知事の建設業許可を取得。法令遵守と品質管理の証として、安心してご依頼いただけます。東海地区の主要なゼネコン・デベロッパーとの実績を積み重ねています。',
              },
              {
                num: '02',
                title: '大規模工事から小規模まで対応',
                desc: '従業員13名の機動力を活かし、住宅・マンション・商業施設・公共インフラまで幅広く対応。発注量に関わらず、同じ品質・同じ誠実さで施工します。',
              },
              {
                num: '03',
                title: '地域に根ざした信頼',
                desc: '2017年の創業以来、東海地区を中心に地域密着で事業を展開。長期的な信頼関係を大切に、リピートしていただけるゼネコン・建設会社が多数います。',
              },
            ].map((item) => (
              <ScrollReveal key={item.num}>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                  <div className="flex-shrink-0">
                    <span className="text-5xl font-bold text-gold opacity-60">{item.num}</span>
                  </div>
                  <div className="border-t border-steel-200 pt-6 md:pt-2">
                    <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                    <p className="text-steel-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-navy text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            鉄筋工事のご相談はOZAKISTEELへ
          </h2>
          <p className="text-steel-300 mb-8">
            見積もり無料・営業押し売りなし。まずはお気軽にご相談ください。
          </p>
          <Link href="/contact" className="btn-primary">
            無料でお見積もりを依頼する
          </Link>
        </div>
      </section>
    </>
  )
}
