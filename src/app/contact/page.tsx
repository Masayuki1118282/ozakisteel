'use client'

import { useState } from 'react'
import type { FormEvent } from 'react'
import ScrollReveal from '@/components/ScrollReveal'

type FormData = {
  name: string
  company: string
  email: string
  tel: string
  type: string
  message: string
  privacy: boolean
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    name: '',
    company: '',
    email: '',
    tel: '',
    type: '',
    message: '',
    privacy: false,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e: Partial<Record<keyof FormData, string>> = {}
    if (!form.name.trim()) e.name = 'お名前を入力してください'
    if (!form.email.trim()) e.email = 'メールアドレスを入力してください'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = '正しいメールアドレスを入力してください'
    if (!form.message.trim()) e.message = 'お問い合わせ内容を入力してください'
    if (!form.privacy) e.privacy = 'プライバシーポリシーへの同意が必要です'
    return e
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-steel-50 px-4">
        <div className="bg-white rounded-lg shadow-md p-12 max-w-md w-full text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-navy mb-4">送信完了</h2>
          <p className="text-steel-500 leading-relaxed">
            お問い合わせいただきありがとうございます。<br />
            平日9:00〜18:00以内にご返信いたします。
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-sm tracking-widest uppercase font-bold mb-3">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Noto Serif JP, serif' }}>
            お問い合わせ
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-steel-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Trust signals */}
          <ScrollReveal>
            <div className="bg-white rounded-lg p-6 mb-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              {[
                ['📅', '平日9:00〜18:00以内に返信'],
                ['🙅', 'しつこい営業一切なし'],
                ['🆓', '見積もり完全無料'],
              ].map(([icon, text]) => (
                <div key={text} className="flex flex-col items-center gap-1">
                  <span className="text-2xl">{icon}</span>
                  <span className="text-sm font-bold text-navy">{text}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal>
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h2 className="text-xl font-bold text-navy mb-8">お問い合わせフォーム</h2>
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">
                    お名前 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="山田 太郎"
                    className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold ${errors.name ? 'border-red-400' : 'border-steel-200'}`}
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">会社名</label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="株式会社〇〇建設"
                    className="w-full border border-steel-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="example@company.co.jp"
                    className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold ${errors.email ? 'border-red-400' : 'border-steel-200'}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                {/* Tel */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">電話番号（任意）</label>
                  <input
                    type="tel"
                    value={form.tel}
                    onChange={(e) => setForm({ ...form, tel: e.target.value })}
                    placeholder="090-0000-0000"
                    className="w-full border border-steel-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">お問い合わせ種別</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full border border-steel-200 rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold bg-white"
                  >
                    <option value="">選択してください</option>
                    <option value="見積もり依頼">見積もり依頼</option>
                    <option value="施工相談">施工相談</option>
                    <option value="採用について">採用について</option>
                    <option value="その他">その他</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-1">
                    お問い合わせ内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder="工事の概要・現場の場所・工期のご希望など、なんでもお気軽にお書きください。"
                    className={`w-full border rounded px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold resize-none ${errors.message ? 'border-red-400' : 'border-steel-200'}`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Privacy */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.privacy}
                      onChange={(e) => setForm({ ...form, privacy: e.target.checked })}
                      className="mt-1 accent-gold"
                    />
                    <span className="text-sm text-steel-500">
                      <a href="/privacy" target="_blank" className="text-gold hover:underline">プライバシーポリシー</a>
                      に同意する <span className="text-red-500">*</span>
                    </span>
                  </label>
                  {errors.privacy && <p className="text-red-500 text-xs mt-1">{errors.privacy}</p>}
                </div>

                <button type="submit" className="btn-primary w-full text-center text-base py-4">
                  無料でお見積もりを依頼する
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
