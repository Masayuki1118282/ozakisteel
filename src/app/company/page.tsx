import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: '会社概要 | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELの会社概要。岐阜県大垣市の鉄筋工事業者。2017年設立、従業員13名。岐阜県知事建設業許可取得。',
}

const companyInfo = [
  ['会社名', '株式会社OZAKISTEEL'],
  ['設立', '2017年4月3日'],
  ['所在地', '〒503-0104 岐阜県大垣市墨俣町下宿240番地1'],
  ['従業員数', '13名'],
  ['事業内容', '鉄筋加工・鉄筋工事業'],
  ['許認可', '岐阜県知事 建設業許可'],
  ['SNS', 'Instagram: @ozakisteel'],
]

export default function CompanyPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">Company</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            会社概要
          </h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">Philosophy</p>
            <h2 className="section-title mb-8">企業理念</h2>
            <div className="w-16 h-0.5 bg-gold mb-10" />
            <blockquote className="text-2xl font-bold text-navy mb-6" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              「誠実な仕事が信頼をつくる」
            </blockquote>
            <p className="text-steel-500 leading-relaxed">
              一つひとつの現場に真摯に向き合い、品質と納期、安全管理を徹底することで、
              お客様と長く続く信頼関係を築いていきます。
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">About</p>
            <h2 className="section-title mb-14">会社情報</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <table className="w-full">
                <tbody className="divide-y divide-steel-100">
                  {companyInfo.map(([label, value]) => (
                    <tr key={label}>
                      <th className="text-left py-5 px-6 font-bold text-navy bg-steel-50 w-40 text-sm align-top">
                        {label}
                      </th>
                      <td className="py-5 px-6 text-steel-600 text-sm">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* History */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">History</p>
            <h2 className="section-title mb-14">沿革</h2>
          </ScrollReveal>
          <div className="relative pl-8 border-l-2 border-steel-200 space-y-10">
            {[
              { year: '2017年4月', text: '株式会社OZAKISTEEL設立（岐阜県大垣市）' },
              { year: '2017年', text: '岐阜県知事 建設業許可取得' },
              { year: '現在', text: '従業員13名体制で東海地区を中心に事業展開中' },
            ].map((item) => (
              <ScrollReveal key={item.year}>
                <div className="relative">
                  <div className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-gold border-2 border-white shadow" />
                  <p className="text-gold font-bold text-sm mb-1">{item.year}</p>
                  <p className="text-steel-600">{item.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">お問い合わせはこちら</h2>
          <p className="text-steel-300 mb-8 text-sm">見積もり無料・営業押し売りなし</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary">無料でお見積もりを依頼する</Link>
            <Link href="/access" className="btn-outline border-white text-white hover:bg-white hover:text-navy">アクセスを確認する</Link>
          </div>
        </div>
      </section>
    </>
  )
}
