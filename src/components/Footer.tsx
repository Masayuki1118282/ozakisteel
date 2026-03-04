import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div>
            <div className="text-2xl font-bold mb-4" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              OZAKI<span className="text-gold">STEEL</span>
            </div>
            <p className="text-steel-300 text-sm leading-relaxed">
              丁寧に、正確に、誠実に。<br />
              岐阜県大垣市を拠点に、東海地区の<br />
              建設インフラを支える鉄筋工事業者。
            </p>
          </div>

          {/* Nav */}
          <div>
            <h3 className="text-sm font-bold text-gold tracking-widest uppercase mb-4">Navigation</h3>
            <nav className="grid grid-cols-2 gap-2">
              {[
                { href: '/', label: 'トップ' },
                { href: '/about', label: '私たちについて' },
                { href: '/services', label: '事業内容' },
                { href: '/recruit', label: '採用情報' },
                { href: '/company', label: '会社概要' },
                { href: '/access', label: 'アクセス' },
                { href: '/contact', label: 'お問い合わせ' },
                { href: '/privacy', label: 'プライバシーポリシー' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-steel-300 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-gold tracking-widest uppercase mb-4">Company</h3>
            <address className="not-italic text-sm text-steel-300 leading-relaxed space-y-1">
              <p className="font-bold text-white">株式会社OZAKISTEEL</p>
              <p>〒503-0104</p>
              <p>岐阜県大垣市墨俣町下宿240番地1</p>
              <p className="mt-3">平日 9:00〜18:00</p>
            </address>
            <div className="flex gap-3 mt-4">
              <a
                href="https://www.instagram.com/ozakisteel/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-full border border-steel-500 hover:border-gold hover:text-gold transition-colors text-steel-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-steel-600 mt-10 pt-6 text-center text-xs text-steel-400">
          <p>© {new Date().getFullYear()} 株式会社OZAKISTEEL All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
