import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(245,240,232,0.08)' }} className="mt-32 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-accent flex items-center justify-center">
                <span className="font-display text-paper text-xs">T</span>
              </div>
              <span className="font-display text-paper tracking-widest">MORPHR</span>
            </div>
            <p className="font-mono text-xs text-muted leading-relaxed">
              AI-powered landing page personalization. 5 agents. Real conversions.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">Product</p>
            <div className="space-y-3">
              {['Features', 'Pricing', 'Changelog', 'Roadmap'].map(i => (
                <Link key={i} href="#" className="block font-mono text-xs text-muted hover:text-paper transition-colors no-underline">{i}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">Developers</p>
            <div className="space-y-3">
              {['Documentation', 'API Reference', 'GitHub', 'Status'].map(i => (
                <Link key={i} href="/docs" className="block font-mono text-xs text-muted hover:text-paper transition-colors no-underline">{i}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-4">Company</p>
            <div className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact'].map(i => (
                <Link key={i} href="#" className="block font-mono text-xs text-muted hover:text-paper transition-colors no-underline">{i}</Link>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(245,240,232,0.08)' }} className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">© 2025 MORPHR. Built on 5-agent architecture.</p>
          <div className="flex items-center gap-6">
            <span className="tag tag-accent">5 AGENTS ACTIVE</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
