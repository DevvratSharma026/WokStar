import { useState, useEffect, useCallback } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Chaos Meter', href: '#chaos'       },
  { label: 'Menu',        href: '#menu'         },
  { label: 'AI Recommender', href: '#ai'        },
  { label: 'Reserve',     href: '#reservation'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = useCallback((href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '1.1rem 3rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: scrolled ? '1px solid rgba(0,255,224,0.1)' : '1px solid transparent',
        background: scrolled ? 'rgba(5,5,10,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        transition: 'background 0.4s, border-color 0.4s',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => scrollTo('#hero')}
        style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: '2rem', letterSpacing: '0.1em',
          color: '#ff2d55', background: 'none', border: 'none',
          cursor: 'none',
          textShadow: '0 0 20px #ff2d55, 0 0 40px rgba(255,45,85,0.4)',
        }}
      >
        WOKSTAR
      </button>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }}
          className="hidden md:flex">
        {NAV_LINKS.map((l) => (
          <li key={l.href}>
            <button
              onClick={() => scrollTo(l.href)}
              style={{
                background: 'none', border: 'none', cursor: 'none',
                color: 'rgba(255,255,255,0.45)',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.68rem', letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.target.style.color = '#00ffe0')}
              onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.45)')}
            >
              {l.label}
            </button>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() => scrollTo('#reservation')}
        className="hidden md:block clip-skew-sm"
        style={{
          fontFamily: "'Bebas Neue', cursive",
          fontSize: '1rem', letterSpacing: '0.1em',
          color: '#05050a', background: '#ff2d55',
          border: 'none', padding: '0.5rem 1.6rem',
          cursor: 'none', transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => (e.target.style.background = '#00ffe0')}
        onMouseLeave={(e) => (e.target.style.background = '#ff2d55')}
      >
        Book a Table
      </button>

      {/* Hamburger */}
      <button
        className="md:hidden"
        onClick={() => setMenuOpen((v) => !v)}
        style={{ background: 'none', border: 'none', cursor: 'none', padding: '0.4rem' }}
        aria-label="Toggle menu"
      >
        <div style={{ width: 24, display: 'flex', flexDirection: 'column', gap: 5 }}>
          {[0, 1, 2].map((i) => (
            <span key={i} style={{
              display: 'block', height: 1,
              background: i === 1 ? '#00ffe0' : '#ff2d55',
              transition: 'transform 0.3s',
            }} />
          ))}
        </div>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1,  y: 0   }}
          exit={{    opacity: 0,  y: -10 }}
          style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            background: 'rgba(5,5,10,0.97)',
            borderBottom: '1px solid rgba(255,45,85,0.2)',
            padding: '1.5rem 2rem',
            display: 'flex', flexDirection: 'column', gap: '1.2rem',
          }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              style={{
                background: 'none', border: 'none', cursor: 'none',
                color: 'rgba(255,255,255,0.6)',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem', letterSpacing: '0.15em',
                textTransform: 'uppercase', textAlign: 'left',
              }}
            >
              {l.label}
            </button>
          ))}
        </motion.div>
      )}
    </motion.nav>
  )
}
