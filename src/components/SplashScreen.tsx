'use client'

import { useEffect, useState } from 'react'

export default function SplashScreen() {
  const [phase, setPhase] = useState<'show' | 'fade' | 'done'>('show')

  useEffect(() => {
    // 1.6s 表示 → 0.6s でフェードアウト → 取り除く
    const fadeTimer = setTimeout(() => setPhase('fade'), 1600)
    const doneTimer = setTimeout(() => setPhase('done'), 2200)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-navy"
      style={{
        transition: 'opacity 0.6s ease',
        opacity: phase === 'fade' ? 0 : 1,
        pointerEvents: phase === 'fade' ? 'none' : 'auto',
      }}
    >
      {/* Logo text */}
      <div
        className="text-4xl md:text-5xl font-bold text-white tracking-widest"
        style={{
          fontFamily: '"Noto Sans JP", sans-serif',
          animation: 'splashIn 0.7s ease forwards',
        }}
      >
        OZAKI<span className="text-gold">STEEL</span>
      </div>

      {/* Tagline */}
      <p
        className="mt-4 text-sm text-steel-300 tracking-[0.25em]"
        style={{ animation: 'splashIn 0.7s ease 0.2s both' }}
      >
        丁寧に、正確に、誠実に。
      </p>

      {/* Gold bar loader */}
      <div className="mt-10 w-24 h-0.5 bg-steel-600 overflow-hidden rounded-full">
        <div
          className="h-full bg-gold rounded-full"
          style={{ animation: 'splashBar 1.4s ease forwards' }}
        />
      </div>

      <style>{`
        @keyframes splashIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes splashBar {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>
    </div>
  )
}
