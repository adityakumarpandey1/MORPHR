import Link from 'next/link'
import { useRouter } from 'next/router'
import { useState } from 'react'

export default function Navbar() {
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { href: '/', label: 'Home' },
    { href: '/app', label: 'Try It' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/analytics', label: 'Analytics' },
    { href: '/docs', label: 'Docs' },
    { href: '/pricing', label: 'Pricing' },
  ]

  return (
    <nav style={{ borderBottom: '1px solid rgba(245,240,232,0.08)' }} className="fixed top-0 left-0 right-0 z-50 bg-ink/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="w-7 h-7 bg-accent flex items-center justify-center">
            <span className="font-display text-paper text-sm">T</span>
          </div>
          <span className="font-display text-paper text-lg tracking-widest">MORPHR</span>
          <span className="tag tag-accent text-xs hidden sm:inline-flex">v2.0</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest px-3 py-2 transition-colors no-underline"
              style={{ color: router.pathname === l.href ? 'var(--accent)' : 'var(--muted)' }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link href="/app" className="btn-primary text-xs no-underline hidden sm:flex">
            Start Free →
          </Link>
          <button
            className="md:hidden text-paper"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <div className="space-y-1">
              <span className="block w-5 h-px bg-paper"></span>
              <span className="block w-5 h-px bg-paper"></span>
              <span className="block w-3 h-px bg-paper"></span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-brutal-sm px-6 py-4 space-y-3">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="block font-mono text-xs uppercase tracking-widest py-2 no-underline"
              style={{ color: router.pathname === l.href ? 'var(--accent)' : 'var(--muted)' }}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/app" className="btn-primary text-xs no-underline inline-flex mt-2">
            Start Free →
          </Link>
        </div>
      )}
    </nav>
  )
}
