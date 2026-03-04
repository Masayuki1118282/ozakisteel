import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: '事業内容（鉄筋工事・鉄筋加工） | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELの事業内容。鉄筋工事・鉄筋加工を中心に、東海地区の大型物件から住宅まで対応。岐阜県知事建設業許可取得済み。',
}

const services = [
  {
    id: 'ironwork',
    title: '鉄筋工事',
    subtitle: 'Ironwork Construction',
    desc: `RC造（鉄筋コンクリート造）・SRC造（鉄骨鉄筋コンクリート造）建築物における鉄筋工事全般を承っています。

配筋・組立から検査対応まで、設計図に基づいた正確な施工を実現。安全基準を徹底しながら、工期内の完工を約束します。

住宅・マンション・商業施設・公共建築・土木インフラ工事まで、幅広い現場での施工実績があります。`,
    points: [
      '住宅・マンション・商業施設への対応',
      '公共建築・土木インフラ工事',
      '大規模物件への対応実績',
      '配筋検査対応',
      '安全管理・品質管理の徹底',
    ],
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80',
  },
  {
    id: 'processing',
    title: '鉄筋加工',
    subtitle: 'Rebar Processing',
    desc: `施工図面に基づく鉄筋の切断・曲げ加工を自社工場で実施。精度の高い加工が現場効率を向上させ、施工品質の安定化に貢献します。

各種サイズ・規格の鉄筋加工に対応。設計変更や追加加工など、柔軟なご依頼にも迅速に対応いたします。

事前に加工することで、現場での作業時間を短縮し、工期短縮・コスト削減を実現します。`,
    points: [
      '各種鉄筋の切断・曲げ加工',
      '設計図に基づく精密加工',
      '多種規格への対応',
      '設計変更・追加加工への柔軟対応',
      '現場での作業効率化',
    ],
    img: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=900&q=80',
  },
]

const faqs = [
  {
    q: '対応エリアはどこですか？',
    a: '主に東海地区（岐阜県・愛知県・三重県・静岡県）を中心に対応しています。詳しくはお問い合わせください。',
  },
  {
    q: '小規模な工事でも対応していただけますか？',
    a: 'はい、対応しております。住宅1棟分の鉄筋工事から大型物件まで、規模に関わらずお気軽にご相談ください。',
  },
  {
    q: '見積もりは無料ですか？',
    a: 'はい、見積もりは無料です。まずはお問い合わせフォームよりご連絡ください。',
  },
  {
    q: '急ぎの工事にも対応していただけますか？',
    a: '状況によりますが、できる限り柔軟に対応いたします。まずはご相談ください。',
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">Services</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            事業内容
          </h1>
        </div>
      </section>

      {/* Services */}
      {services.map((service, i) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 md:py-28 ${i % 2 === 0 ? 'bg-white' : 'bg-steel-50'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}>
              {/* Image */}
              <ScrollReveal className="flex-1">
                <div className="rounded-lg overflow-hidden shadow-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.img}
                    alt={`${service.title} - 株式会社OZAKISTEELの施工現場`}
                    className="w-full h-72 md:h-96 object-cover"
                  />
                </div>
              </ScrollReveal>
              {/* Text */}
              <ScrollReveal className="flex-1">
                <p className="text-gold text-xs tracking-widest uppercase font-bold mb-2">{service.subtitle}</p>
                <h2 className="section-title mb-6">{service.title}</h2>
                <p className="text-steel-500 leading-relaxed mb-6 whitespace-pre-line text-sm">
                  {service.desc}
                </p>
                <ul className="space-y-2">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-steel-600">
                      <span className="text-gold font-bold mt-0.5">✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-16 bg-navy text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-4">まずは無料でご相談ください</h2>
          <p className="text-steel-300 mb-8 text-sm">見積もり無料・営業押し売りなし・平日9:00〜18:00対応</p>
          <Link href="/contact" className="btn-primary">
            無料でお見積もりを依頼する
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle text-center">FAQ</p>
            <h2 className="section-title text-center mb-14">よくある質問</h2>
          </ScrollReveal>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <ScrollReveal key={faq.q}>
                <details className="group bg-steel-50 rounded-lg">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-navy">
                    <span>Q. {faq.q}</span>
                    <span className="text-gold group-open:rotate-45 transition-transform duration-200 ml-4 text-xl flex-shrink-0">+</span>
                  </summary>
                  <div className="px-6 pb-6 text-steel-500 text-sm leading-relaxed">
                    A. {faq.a}
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
