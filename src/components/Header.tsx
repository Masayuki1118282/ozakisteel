'use client'

import Link from 'next/link'
import { useState } from 'react'

const navLinks = [
  { href: '/about', label: '私たちについて' },
  { href: '/services', label: '事業内容' },
  { href: '/recruit', label: '採用情報' },
  { href: '/company', label: '会社概要' },
  { href: '/access', label: 'アクセス' },
  { href: '/contact', label: 'お問い合わせ' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl md:text-2xl font-bold text-navy" style={{ fontFamily: 'Noto Serif JP, serif' }}>
              OZAKI<span className="text-gold">STEEL</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-steel-500 hover:text-navy font-medium transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary text-sm py-2 px-5">
              無料でお見積もりを依頼する
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setOpen(!open)}
            aria-label="メニュー"
          >
            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-navy transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-steel-100 shadow-lg">
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 px-4 text-steel-600 hover:text-navy hover:bg-steel-50 rounded font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn-primary text-center mt-2"
            >
              無料でお見積もりを依頼する
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
