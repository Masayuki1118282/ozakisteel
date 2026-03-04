import Link from 'next/link'

export default function SpFixedCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-steel-200 shadow-lg px-4 py-3">
      <Link href="/contact" className="btn-primary w-full text-center block text-sm">
        無料でお見積もりを依頼する
      </Link>
    </div>
  )
}
