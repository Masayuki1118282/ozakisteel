import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'プライバシーポリシー | 株式会社OZAKISTEEL',
  description: '株式会社OZAKISTEELのプライバシーポリシー。個人情報の取り扱いについて。',
}

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            プライバシーポリシー
          </h1>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-slate max-w-none">
          <p className="text-steel-500 text-sm mb-8">最終更新日：2024年4月1日</p>

          <p className="text-steel-600 leading-relaxed mb-8">
            株式会社OZAKISTEEL（以下「当社」）は、お客様の個人情報の保護を重要な責務と考え、
            以下のプライバシーポリシーを定め、これを遵守します。
          </p>

          {[
            {
              title: '1. 個人情報の定義',
              body: '個人情報とは、氏名、住所、電話番号、メールアドレスなど、特定の個人を識別できる情報をいいます。',
            },
            {
              title: '2. 個人情報の収集',
              body: '当社は、お問い合わせフォーム、採用応募などを通じて、適法かつ公正な手段により個人情報を収集します。',
            },
            {
              title: '3. 個人情報の利用目的',
              body: '当社は収集した個人情報を以下の目的のために利用します。\n・お問い合わせへの回答\n・サービスの提供\n・採用選考\n・業務上の連絡',
            },
            {
              title: '4. 個人情報の第三者提供',
              body: '当社は、法令に基づく場合を除き、本人の同意なく個人情報を第三者に提供することはありません。',
            },
            {
              title: '5. 個人情報の管理',
              body: '当社は、個人情報の漏えい、滅失、毀損を防止するため、適切な安全管理措置を講じます。',
            },
            {
              title: '6. 個人情報の開示・訂正・削除',
              body: '本人から個人情報の開示・訂正・削除を求められた場合、合理的な期間内に対応します。お問い合わせフォームよりご連絡ください。',
            },
            {
              title: '7. Cookie（クッキー）の使用',
              body: '当社ウェブサイトでは、利用状況の分析のためCookieを使用する場合があります。ブラウザの設定によりCookieを無効にすることができます。',
            },
            {
              title: '8. プライバシーポリシーの変更',
              body: '当社は、法令の改正や業務内容の変更に応じて、本ポリシーを変更することがあります。変更後のポリシーはウェブサイト上に掲示します。',
            },
            {
              title: '9. お問い合わせ',
              body: '個人情報の取り扱いに関するお問い合わせは、当社お問い合わせフォームよりご連絡ください。\n\n株式会社OZAKISTEEL\n〒503-0104 岐阜県大垣市墨俣町下宿240番地1',
            },
          ].map((section) => (
            <div key={section.title} className="mb-10">
              <h2 className="text-lg font-bold text-navy mb-3">{section.title}</h2>
              <p className="text-steel-600 text-sm leading-relaxed whitespace-pre-line">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
