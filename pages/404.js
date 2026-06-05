import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'

export default function NotFound() {
  return (
    <>
      <Head><title>Morphr — 404</title></Head>
      <div className="noise min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-6">
          <div className="text-center">
            <div className="font-display mb-4" style={{ fontSize: 'clamp(8rem, 20vw, 16rem)', color: 'rgba(245,240,232,0.04)', lineHeight: 1 }}>404</div>
            <h1 className="font-display text-paper mb-4" style={{ fontSize: '3rem', letterSpacing: '-0.02em', marginTop: '-4rem' }}>
              PAGE NOT<br /><span style={{ color: 'var(--accent)' }}>FOUND.</span>
            </h1>
            <p className="font-mono text-xs mb-8" style={{ color: 'var(--muted)' }}>
              The agent couldn't locate this page.
            </p>
            <Link href="/" className="btn-primary no-underline">← Back to Home</Link>
          </div>
        </div>
      </div>
    </>
  )
}
