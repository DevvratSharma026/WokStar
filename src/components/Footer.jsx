import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const ref = useRef(null)

  useGSAP(() => {
    gsap.from('.footer-el', {
      y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: ref.current, start: 'top 90%' },
    })
  }, { scope: ref })

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer
      ref={ref}
      style={{
        position: 'relative', zIndex: 1,
        padding: 'clamp(2rem,5vw,3rem) clamp(1.5rem,5vw,3rem)',
        background: '#05050a',
        borderTop: '1px solid #1a1a33',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {/* Top */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          flexWrap: 'wrap', gap: '2rem', paddingBottom: '2rem',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}>
          <div className="footer-el">
            <p style={{
              fontFamily: "'Bebas Neue',cursive", fontSize: 'clamp(2.5rem,5vw,4rem)',
              lineHeight: 1, color: '#ff2d55',
              textShadow: '0 0 20px #ff2d55, 0 0 40px rgba(255,45,85,0.3)',
            }}>WOKSTAR</p>
            <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', marginTop: '0.3rem' }}>
              // Neo-Tokyo Street Food // New Delhi //
            </p>
          </div>

          <div className="footer-el" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.25)' }}>Navigate</p>
            {[
              ['#chaos',       'Chaos Meter'],
              ['#menu',        'Menu'],
              ['#ai',          'AI Recommender'],
              ['#reservation', 'Reservations'],
            ].map(([href, label]) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                data-cursor
                style={{
                  background: 'none', border: 'none',
                  color: 'rgba(255,255,255,0.35)',
                  fontFamily: "'Space Mono',monospace",
                  fontSize: '0.68rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', cursor: 'none',
                  textAlign: 'left', transition: 'color 0.2s', padding: 0,
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#00ffe0'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="footer-el" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <p style={{ fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.25)' }}>Find Us</p>
            {[['Instagram','#'],['Zomato','#'],['Swiggy','#'],['Google Maps','#']].map(([label, href]) => (
              <a
                key={label}
                href={href}
                data-cursor
                style={{
                  color: 'rgba(255,255,255,0.35)',
                  fontFamily: "'Space Mono',monospace",
                  fontSize: '0.68rem', letterSpacing: '0.12em',
                  textTransform: 'uppercase', textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#ffb800'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-el" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          paddingTop: '1.5rem', flexWrap: 'wrap', gap: '0.5rem',
        }}>
          <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em' }}>
            © 2077 WOKSTAR. ALL RIGHTS RESERVED.
          </p>
          <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.1)', letterSpacing: '0.08em' }}>
            BUILT FOR THE HUNGRY. DESIGNED FOR THE BOLD.
          </p>
        </div>
      </div>
    </footer>
  )
}
