import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy text-white overflow-hidden min-h-[85vh] flex items-center">
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-navy opacity-75" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-4">
            岐阜県大垣市 ｜ 鉄筋工事専門業者
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            誠実な仕事が、<br className="hidden md:block" />
            信頼をつくる。
          </h1>
          <p className="text-lg md:text-xl text-steel-200 max-w-xl mb-10 leading-relaxed">
            丁寧に、正確に、誠実に。<br />
            株式会社OZAKISTEELは東海地区の<br className="md:hidden" />
            鉄筋工事・鉄筋加工を担う専門業者です。
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-primary text-center">
              無料でお見積もりを依頼する
            </Link>
            <Link href="/services" className="btn-outline border-white text-white hover:bg-white hover:text-navy text-center">
              事業内容を見る
            </Link>
          </div>
        </div>
        {/* Bottom gold bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle text-center">Why OZAKISTEEL</p>
            <h2 className="section-title text-center mb-4">選ばれる理由</h2>
            <p className="text-center text-steel-400 mb-14 max-w-xl mx-auto">
              一つひとつの現場に真摯に向き合い、品質と納期、安全管理を徹底することで<br className="hidden md:block" />
              お客様と長く続く信頼関係を築いています。
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
            {[
              {
                icon: '⚙️',
                title: '高い施工精度',
                desc: '鉄筋加工・組立・配筋の全工程において、正確さと品質を最優先。豊富な経験を持つ職人が担当します。',
              },
              {
                icon: '🏗️',
                title: '大規模工事にも対応',
                desc: '小規模な現場から大規模ビル・マンション・インフラ工事まで柔軟に対応。岐阜県知事建設業許可取得済み。',
              },
              {
                icon: '🤝',
                title: '誠実なパートナーシップ',
                desc: '「丁寧に、正確に、誠実に」をモットーに、納期・安全管理を徹底。ゼネコン・デベロッパーから信頼されています。',
              },
            ].map((item) => (
              <ScrollReveal key={item.title}>
                <div className="bg-steel-50 rounded-lg p-8 h-full">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-navy mb-3">{item.title}</h3>
                  <p className="text-steel-500 leading-relaxed text-sm">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/about" className="btn-outline border-navy text-navy hover:bg-navy hover:text-white">
              私たちについて詳しく見る
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle text-center">Services</p>
            <h2 className="section-title text-center mb-14">事業内容</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: '鉄筋工事',
                desc: 'RC造・SRC造建築物の配筋・組立工事を担当。設計図通りの精度を保ちながら、安全・迅速な施工を実現します。住宅から大型施設・インフラ工事まで幅広く対応。',
                img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
              },
              {
                title: '鉄筋加工',
                desc: '施工図に基づく鉄筋の切断・曲げ加工を自社で行います。精度の高い加工により、現場での作業効率を大幅に向上。各種鉄筋規格に対応した加工が可能です。',
                img: 'https://images.unsplash.com/photo-1581094271901-8022df4466f9?w=800&q=80',
              },
            ].map((service) => (
              <ScrollReveal key={service.title}>
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <div className="relative h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={service.img}
                      alt={`${service.title}の施工現場 - 株式会社OZAKISTEEL`}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                    <p className="text-steel-500 text-sm leading-relaxed mb-4">{service.desc}</p>
                    <Link href="/services" className="text-gold font-bold text-sm hover:underline">
                      詳細を見る →
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="btn-primary">
              無料でお見積もりを依頼する
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 md:py-28 bg-navy text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="section-subtitle text-center">Our Philosophy</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              企業理念
            </h2>
            <div className="w-16 h-0.5 bg-gold mx-auto mb-10" />
            <blockquote className="text-xl md:text-2xl leading-relaxed text-steel-100 mb-8" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              「誠実な仕事が信頼をつくる」
            </blockquote>
            <p className="text-steel-300 leading-relaxed max-w-2xl mx-auto">
              一つひとつの現場に真摯に向き合い、品質と納期、安全管理を徹底することで、
              お客様と長く続く信頼関係を築いていきます。
            </p>
            <div className="mt-10">
              <Link href="/about" className="btn-outline border-white text-white hover:bg-white hover:text-navy">
                私たちについて
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Recruit Teaser */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-steel-50 rounded-2xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <ScrollReveal>
              <p className="section-subtitle">Recruit</p>
              <h2 className="section-title mb-4">採用情報</h2>
              <p className="text-steel-500 max-w-lg leading-relaxed">
                OZAKISTEELでは、共に成長できる仲間を募集しています。
                未経験者も歓迎。一人ひとりの成長を大切にする職場環境です。
              </p>
            </ScrollReveal>
            <div className="flex-shrink-0">
              <Link href="/recruit" className="btn-primary whitespace-nowrap">
                採用情報を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="section-subtitle text-center">Contact</p>
            <h2 className="section-title text-center mb-6">お問い合わせ・お見積もり</h2>
            <p className="text-steel-500 mb-4 leading-relaxed">
              鉄筋工事・鉄筋加工に関するご相談・お見積もりは無料です。<br />
              お気軽にお問い合わせください。
            </p>
            <p className="text-sm text-steel-400 mb-10">
              ✅ 平日9:00〜18:00以内に返信 ✅ しつこい営業一切なし ✅ 完全無料
            </p>
            <Link href="/contact" className="btn-primary text-lg px-12 py-5">
              無料でお見積もりを依頼する
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
