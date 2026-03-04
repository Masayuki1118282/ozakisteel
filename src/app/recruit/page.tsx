import type { Metadata } from 'next'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal'

export const metadata: Metadata = {
  title: '採用情報 | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELの採用情報。鉄筋工事業の仲間を募集中。岐阜県大垣市勤務。未経験歓迎。一人ひとりの成長を大切にする職場です。',
}

export default function RecruitPage() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">Recruit</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            採用情報
          </h1>
        </div>
      </section>

      {/* Message */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">Message</p>
            <h2 className="section-title mb-8">共に成長できる仲間を探しています</h2>
            <div className="w-16 h-0.5 bg-gold mb-10" />
            <div className="text-steel-500 leading-relaxed space-y-4">
              <p>
                私たちOZAKISTEELは、「丁寧に、正確に、誠実に」をモットーに、
                東海地区の建設インフラを支えています。
              </p>
              <p>
                鉄筋工事は建物の骨格をつくる、まさに建設の根幹を担う仕事。
                あなたが組み立てた鉄筋の上に、マンションが、病院が、学校が建ちます。
                地域の人々の暮らしを支えているという誇りを、一緒に感じていただける方をお待ちしています。
              </p>
              <p>
                未経験の方も大歓迎。先輩スタッフが丁寧にサポートします。
                経験者の方はこれまでのスキルをぜひ活かしてください。
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Jobs */}
      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle">Jobs</p>
            <h2 className="section-title mb-14">募集職種</h2>
          </ScrollReveal>

          {/* Position 1 */}
          <ScrollReveal>
            <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-navy text-white text-xs font-bold px-3 py-1 rounded">正社員</span>
                <h3 className="text-xl font-bold text-navy">鉄筋工（施工スタッフ）</h3>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-steel-100">
                  {[
                    ['仕事内容', '鉄筋の配筋・組立・加工業務。先輩スタッフと一緒に現場で作業します。'],
                    ['勤務地', '岐阜県大垣市および東海地区各所（車通勤可）'],
                    ['勤務時間', '8:00〜17:00（現場により変動あり）'],
                    ['給与', '月給 220,000円〜（経験・能力により応相談）'],
                    ['休日・休暇', '日曜日・祝日・夏季・年末年始'],
                    ['待遇・福利厚生', '社会保険完備・制服支給・資格取得支援'],
                    ['応募資格', '普通自動車免許（AT可）。未経験者歓迎。'],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <td className="py-3 pr-6 font-bold text-navy w-28 flex-shrink-0 align-top">{label}</td>
                      <td className="py-3 text-steel-500">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>

          {/* Position 2 */}
          <ScrollReveal>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-gold text-white text-xs font-bold px-3 py-1 rounded">パート・アルバイト</span>
                <h3 className="text-xl font-bold text-navy">鉄筋加工スタッフ</h3>
              </div>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-steel-100">
                  {[
                    ['仕事内容', '鉄筋の切断・曲げ加工など。機械操作のサポートから始められます。'],
                    ['勤務地', '岐阜県大垣市内 加工場'],
                    ['勤務時間', '8:00〜17:00（相談可）'],
                    ['給与', '時給 1,100円〜（経験・能力により応相談）'],
                    ['休日・休暇', '日曜日・祝日'],
                    ['応募資格', '未経験者歓迎。体力に自信のある方。'],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <td className="py-3 pr-6 font-bold text-navy w-28 flex-shrink-0 align-top">{label}</td>
                      <td className="py-3 text-steel-500">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Work environment */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="section-subtitle text-center">Work Environment</p>
            <h2 className="section-title text-center mb-14">職場環境</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📋', title: '充実した研修', desc: '未経験者でも安心。先輩が丁寧に指導します。' },
              { icon: '🏆', title: '資格取得支援', desc: '各種建設業資格の取得をバックアップ。' },
              { icon: '👥', title: 'アットホーム', desc: '13名の少数精鋭。一人ひとりを大切にします。' },
              { icon: '📈', title: 'キャリアアップ', desc: '技術・経験に応じた待遇改善を実施。' },
            ].map((item) => (
              <ScrollReveal key={item.title}>
                <div className="bg-steel-50 rounded-lg p-6 text-center">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-steel-500">{item.desc}</p>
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
            まずは気軽にご応募ください
          </h2>
          <p className="text-steel-300 mb-8">
            採用に関するご質問もお気軽に。お問い合わせフォームよりご連絡ください。
          </p>
          <Link href="/contact" className="btn-primary">
            採用に応募する・相談する
          </Link>
        </div>
      </section>
    </>
  )
}
