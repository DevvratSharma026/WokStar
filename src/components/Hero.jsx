import { useEffect, useRef, memo, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

/* ── Cityscape SVG silhouette ───────────────────────────── */
const Cityscape = memo(() => (
  <svg
    viewBox="0 0 1440 220"
    preserveAspectRatio="none"
    style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      width: '100%', height: 220, pointerEvents: 'none',
    }}
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ff2d55" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#05050a" stopOpacity="1" />
      </linearGradient>
      <linearGradient id="cyanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#00ffe0" stopOpacity="0.12" />
        <stop offset="100%" stopColor="#05050a" stopOpacity="1" />
      </linearGradient>
    </defs>

    {/* Far bg buildings */}
    {[
      [0,160,40,60],[50,140,30,80],[85,150,35,70],[125,130,25,90],
      [155,145,40,75],[200,125,30,95],[235,138,20,82],[260,150,45,70],
      [310,120,25,100],[340,140,30,80],[375,128,22,92],[400,145,40,75],
      [445,115,28,105],[478,135,35,85],[518,148,20,72],[542,122,30,98],
      [577,138,25,82],[607,150,40,70],[652,118,22,102],[678,132,35,88],
      [718,145,28,75],[750,120,30,100],[785,136,25,84],[815,148,40,72],
      [860,115,22,105],[886,130,35,90],[926,142,28,78],[958,118,30,102],
      [993,134,25,86],[1023,146,40,74],[1068,112,22,108],[1094,128,35,92],
      [1134,140,28,80],[1166,116,30,104],[1201,132,25,88],[1231,144,40,76],
      [1276,110,22,110],[1302,126,35,94],[1342,138,28,82],[1374,114,30,106],
      [1409,130,25,90],[1439,142,1,78],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} fill="url(#skyGrad)" opacity="0.6" />
    ))}

    {/* Mid buildings */}
    {[
      [0,175,55,45],[60,160,45,60],[110,168,50,52],[165,155,60,65],
      [230,162,40,58],[275,170,55,50],[335,152,65,68],[405,165,45,55],
      [455,158,70,62],[530,168,50,52],[585,155,60,65],[650,162,45,58],
      [700,170,55,50],[760,150,65,70],[830,163,50,57],[885,157,60,63],
      [950,165,45,55],[1000,152,70,68],[1075,160,55,60],[1135,153,60,67],
      [1200,162,50,58],[1255,156,65,64],[1325,163,50,57],[1380,158,60,62],
    ].map(([x, y, w, h], i) => (
      <rect key={i} x={x} y={y} width={w} height={h} fill="#0d0d1a" stroke="#1a1a33" strokeWidth="0.5" opacity="0.9" />
    ))}

    {/* Neon window dots */}
    {Array.from({ length: 80 }, (_, i) => ({
      x: 20 + (i * 179) % 1400,
      y: 158 + (i * 37) % 50,
      c: i % 3 === 0 ? '#ff2d55' : i % 3 === 1 ? '#00ffe0' : '#ffb800',
      op: 0.3 + (i % 5) * 0.12,
    })).map((d, i) => (
      <rect key={i} x={d.x} y={d.y} width={2} height={3} fill={d.c} opacity={d.op} />
    ))}

    {/* Ground fog */}
    <rect x="0" y="190" width="1440" height="30" fill="url(#skyGrad)" opacity="0.5" />
  </svg>
))
Cityscape.displayName = 'Cityscape'

/* ── Typewriter hook ────────────────────────────────────── */
function useTypewriter(text, speed = 55, startDelay = 1800) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    let i = 0
    const t = setTimeout(() => {
      const id = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) clearInterval(id)
      }, speed)
      return () => clearInterval(id)
    }, startDelay)
    return () => clearTimeout(t)
  }, [text, speed, startDelay])
  return displayed
}

/* ── HUD Corner bracket ─────────────────────────────────── */
const HudCorner = memo(({ pos }) => {
  const size = 22, stroke = '#00ffe0', sw = 1.5, op = 0.55
  const isRight = pos.includes('right')
  const isBottom = pos.includes('bottom')
  return (
    <svg width={size} height={size} style={{
      position: 'absolute',
      [isBottom ? 'bottom' : 'top']: 0,
      [isRight  ? 'right'  : 'left']: 0,
      opacity: op,
    }}>
      {!isRight  && !isBottom && <><line x1="0" y1="0" x2={size} y2="0" stroke={stroke} strokeWidth={sw}/><line x1="0" y1="0" x2="0" y2={size} stroke={stroke} strokeWidth={sw}/></>}
      {isRight   && !isBottom && <><line x1="0" y1="0" x2={size} y2="0" stroke={stroke} strokeWidth={sw}/><line x1={size} y1="0" x2={size} y2={size} stroke={stroke} strokeWidth={sw}/></>}
      {!isRight  && isBottom  && <><line x1="0" y1={size} x2={size} y2={size} stroke={stroke} strokeWidth={sw}/><line x1="0" y1="0" x2="0" y2={size} stroke={stroke} strokeWidth={sw}/></>}
      {isRight   && isBottom  && <><line x1="0" y1={size} x2={size} y2={size} stroke={stroke} strokeWidth={sw}/><line x1={size} y1="0" x2={size} y2={size} stroke={stroke} strokeWidth={sw}/></>}
    </svg>
  )
})
HudCorner.displayName = 'HudCorner'

/* ── Glitch Title ───────────────────────────────────────── */
const GlitchTitle = memo(() => {
  const style = {
    fontFamily: "'Bebas Neue', cursive",
    fontSize: 'clamp(7rem, 19vw, 14rem)',
    lineHeight: 0.88,
    letterSpacing: '0.02em',
    position: 'relative',
    userSelect: 'none',
  }
  const glitchBase = `
    @keyframes glitch-skew {
      0%  { transform: skew(0deg) }
      20% { transform: skew(-1.5deg) }
      21% { transform: skew(0deg) }
      60% { transform: skew(0deg) }
      61% { transform: skew(1deg) }
      62% { transform: skew(0deg) }
      100%{ transform: skew(0deg) }
    }
    @keyframes glitch-r {
      0%,90%,100% { clip-path: inset(0 0 100% 0); transform: translate(0) }
      91% { clip-path: inset(8% 0 72% 0); transform: translate(-3px, 1px); opacity: 0.8 }
      93% { clip-path: inset(45% 0 38% 0); transform: translate(3px, -1px); opacity: 0.8 }
      95% { clip-path: inset(70% 0 12% 0); transform: translate(-2px, 0); opacity: 0.8 }
      97% { clip-path: inset(20% 0 65% 0); transform: translate(2px, 1px); opacity: 0.8 }
      99% { clip-path: inset(0 0 100% 0); transform: translate(0) }
    }
    @keyframes glitch-b {
      0%,88%,100% { clip-path: inset(0 0 100% 0); transform: translate(0) }
      89% { clip-path: inset(60% 0 22% 0); transform: translate(3px, -1px); opacity: 0.7 }
      91% { clip-path: inset(15% 0 70% 0); transform: translate(-3px, 1px); opacity: 0.7 }
      93% { clip-path: inset(80% 0 5% 0);  transform: translate(2px, 0); opacity: 0.7 }
      95% { clip-path: inset(0 0 100% 0); transform: translate(0) }
    }
    @keyframes scan-line {
      0%   { top: -4px; opacity: 0 }
      5%   { opacity: 0.6 }
      95%  { opacity: 0.6 }
      100% { top: 100%; opacity: 0 }
    }
    @keyframes flicker {
      0%,96%,100%{opacity:1} 97%{opacity:0.25} 98%{opacity:1} 99%{opacity:0.55}
    }
    @keyframes bob {
      0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(6px)}
    }
    @keyframes steamUp {
      0%{transform:translateY(0) scaleX(1);opacity:0.4}
      100%{transform:translateY(-220px) scaleX(5);opacity:0}
    }
    @keyframes hud-pulse {
      0%,100%{opacity:0.55} 50%{opacity:0.9}
    }
    @keyframes stat-in {
      from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)}
    }
  `
  return (
    <>
      <style>{glitchBase}</style>
      <div style={{ ...style, animation: 'glitch-skew 6s infinite' }}>
        {/* WOK line */}
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <span style={{ display: 'block', color: '#fff', textShadow: '0 0 80px rgba(255,45,85,0.2)' }}>WOK</span>
          <span style={{
            position: 'absolute', inset: 0, display: 'block', color: '#ff2d55',
            animation: 'glitch-r 6s infinite', pointerEvents: 'none',
          }}>WOK</span>
          <span style={{
            position: 'absolute', inset: 0, display: 'block', color: '#00ffe0',
            animation: 'glitch-b 6s 0.3s infinite', pointerEvents: 'none',
          }}>WOK</span>
        </div>

        {/* STAR line — hot neon + flicker */}
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <span style={{
            display: 'block', color: '#ff2d55',
            textShadow: '0 0 30px #ff2d55, 0 0 70px rgba(255,45,85,0.6), 0 0 120px rgba(255,45,85,0.2)',
            animation: 'flicker 5s infinite',
          }}>STAR</span>
          <span style={{
            position: 'absolute', inset: 0, display: 'block', color: '#fff',
            animation: 'glitch-r 6s 0.8s infinite', pointerEvents: 'none',
          }}>STAR</span>
          <span style={{
            position: 'absolute', inset: 0, display: 'block', color: '#00ffe0',
            animation: 'glitch-b 6s 1.1s infinite', pointerEvents: 'none',
          }}>STAR</span>

          {/* Scan line sweep */}
          <div style={{
            position: 'absolute', left: 0, right: 0, height: 3,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)',
            animation: 'scan-line 7s 2s infinite',
            pointerEvents: 'none',
          }} />
        </div>
      </div>
    </>
  )
})
GlitchTitle.displayName = 'GlitchTitle'

/* ── Steam particles ────────────────────────────────────── */
const Steam = memo(() => (
  <div style={{ position:'absolute', bottom:80, left:0, right:0, height:240, overflow:'hidden', pointerEvents:'none' }}>
    {Array.from({ length: 22 }, (_, i) => (
      <div key={i} style={{
        position: 'absolute', bottom: 0,
        left: `${6 + (i * 4.3) % 88}%`,
        width: `${2 + (i % 4)}px`,
        height: `${25 + (i % 5) * 16}px`,
        background: 'rgba(255,255,255,0.045)',
        borderRadius: '50%',
        animation: `steamUp ${2.5 + (i % 5) * 0.5}s ease-out ${(i % 7) * 0.55}s infinite`,
      }} />
    ))}
  </div>
))
Steam.displayName = 'Steam'

/* ── Parallax wrapper ───────────────────────────────────── */
function useParallax(ref, strength = 18) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e) => {
      const cx = window.innerWidth  / 2
      const cy = window.innerHeight / 2
      const dx = (e.clientX - cx) / cx
      const dy = (e.clientY - cy) / cy
      gsap.to(el, {
        x: dx * strength, y: dy * (strength * 0.5),
        duration: 1.2, ease: 'power2.out',
      })
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [ref, strength])
}

/* ── Main Hero ──────────────────────────────────────────── */
export default function Hero() {
  const parallaxRef = useRef(null)
  const subtitle    = useTypewriter('Blazing Flavours. Zero Mercy. Maximum Heat.', 48, 2000)
  useParallax(parallaxRef, 14)

  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section
      id="hero"
      style={{
        position: 'relative', height: '100vh', minHeight: 600,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center',
        textAlign: 'center', overflow: 'hidden', zIndex: 1,
      }}
    >
      {/* ── Multi-layer radial glow bg ── */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `
          radial-gradient(ellipse 70% 55% at 50% 68%, rgba(255,45,85,0.14) 0%, transparent 65%),
          radial-gradient(ellipse 40% 35% at 15% 80%, rgba(0,255,224,0.08) 0%, transparent 55%),
          radial-gradient(ellipse 35% 30% at 85% 75%, rgba(255,184,0,0.06) 0%, transparent 55%)
        `,
      }} />

      {/* ── Ambient horizontal neon lines ── */}
      {[
        { top: '28%', color: 'rgba(255,45,85,0.06)',  w: '60%' },
        { top: '55%', color: 'rgba(0,255,224,0.05)',  w: '45%' },
        { top: '72%', color: 'rgba(255,184,0,0.04)',  w: '55%' },
      ].map((l, i) => (
        <div key={i} style={{
          position: 'absolute', top: l.top, left: '50%',
          transform: 'translateX(-50%)',
          width: l.w, height: 1,
          background: `linear-gradient(90deg, transparent, ${l.color}, transparent)`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* ── HUD corners ── */}
      {['top-left','top-right','bottom-left','bottom-right'].map((p) => (
        <div key={p} style={{
          position: 'absolute',
          top:    p.includes('top')    ? '2rem' : 'auto',
          bottom: p.includes('bottom') ? '5rem' : 'auto',
          left:   p.includes('left')   ? '2rem' : 'auto',
          right:  p.includes('right')  ? '2rem' : 'auto',
          animation: 'hud-pulse 3s ease-in-out infinite',
          animationDelay: `${['top-left','top-right','bottom-left','bottom-right'].indexOf(p) * 0.4}s`,
        }}>
          <HudCorner pos={p} />
        </div>
      ))}

      {/* ── HUD micro-labels ── */}
      <div style={{
        position: 'absolute', top: '2.1rem', left: '3.6rem',
        fontSize: '0.55rem', letterSpacing: '0.18em',
        color: 'rgba(0,255,224,0.4)', fontFamily: "'Space Mono',monospace",
        textTransform: 'uppercase',
      }}>SYS: ONLINE</div>
      <div style={{
        position: 'absolute', top: '2.1rem', right: '3.6rem',
        fontSize: '0.55rem', letterSpacing: '0.18em',
        color: 'rgba(0,255,224,0.4)', fontFamily: "'Space Mono',monospace",
        textTransform: 'uppercase', textAlign: 'right',
      }}>V 2.077</div>
      <div style={{
        position: 'absolute', bottom: '5.2rem', left: '3.6rem',
        fontSize: '0.55rem', letterSpacing: '0.18em',
        color: 'rgba(255,45,85,0.4)', fontFamily: "'Space Mono',monospace",
        textTransform: 'uppercase',
      }}>NEO-DELHI</div>
      <div style={{
        position: 'absolute', bottom: '5.2rem', right: '3.6rem',
        fontSize: '0.55rem', letterSpacing: '0.18em',
        color: 'rgba(255,45,85,0.4)', fontFamily: "'Space Mono',monospace",
        textTransform: 'uppercase',
      }}>EST. 2077</div>

      {/* ── Parallax content group ── */}
      <div ref={parallaxRef} style={{ position: 'relative', zIndex: 2 }}>
        {/* Tag line */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            fontSize: '0.65rem', letterSpacing: '0.28em',
            color: '#00ffe0', textTransform: 'uppercase', marginBottom: '1.2rem',
          }}
        >
          // Neo-Tokyo Street Food // Est. 2077 //
        </motion.p>

        {/* Glitch title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1,  scale: 1    }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlitchTitle />
        </motion.div>

        {/* Typewriter subtitle */}
        <div style={{
          fontSize: '0.8rem', letterSpacing: '0.12em',
          color: 'rgba(255,255,255,0.45)', marginTop: '1.6rem',
          textTransform: 'uppercase', minHeight: '1.4em',
          fontFamily: "'Space Mono',monospace",
        }}>
          {subtitle}
          <span style={{
            display: 'inline-block', width: 7, height: '0.9em',
            background: '#ff2d55', verticalAlign: 'text-bottom',
            marginLeft: 3,
            animation: subtitle.length < 42 ? 'flicker 0.6s step-end infinite' : 'none',
            opacity: subtitle.length < 42 ? 1 : 0,
          }} />
        </div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1,  y: 0  }}
          transition={{ duration: 0.8, delay: 1.6 }}
          style={{ display: 'flex', gap: '1.5rem', marginTop: '2.8rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button
            onClick={() => scrollTo('#menu')}
            className="clip-skew"
            data-cursor
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: '1.15rem', letterSpacing: '0.12em',
              color: '#05050a', background: '#00ffe0',
              border: 'none', padding: '0.75rem 2.6rem',
              cursor: 'none', transition: 'background 0.2s, transform 0.2s',
              boxShadow: '0 0 24px rgba(0,255,224,0.35)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background='#ff2d55'; e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 0 30px rgba(255,45,85,0.5)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background='#00ffe0'; e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 0 24px rgba(0,255,224,0.35)' }}
          >
            Explore Menu
          </button>
          <button
            onClick={() => scrollTo('#chaos')}
            className="clip-skew"
            data-cursor
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: '1.15rem', letterSpacing: '0.12em',
              color: '#ff2d55', background: 'transparent',
              border: '1px solid #ff2d55', padding: '0.75rem 2.6rem',
              cursor: 'none', transition: 'background 0.2s, transform 0.2s',
              boxShadow: '0 0 18px rgba(255,45,85,0.2)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background='rgba(255,45,85,0.1)'; e.currentTarget.style.transform='translateY(-2px)' }}
            onMouseLeave={(e) => { e.currentTarget.style.background='transparent'; e.currentTarget.style.transform='translateY(0)' }}
          >
            Live Chaos
          </button>
        </motion.div>
      </div>

      {/* ── Live stats bar ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
        style={{
          position: 'absolute', bottom: '4.2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: '0',
          border: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(5,5,10,0.7)',
          backdropFilter: 'blur(8px)',
          overflow: 'hidden', zIndex: 3,
          animation: 'stat-in 0.6s 2.4s both',
          whiteSpace: 'nowrap',
        }}
      >
        {[
          { label: 'Orders Today', val: '1,399+', color: '#ff2d55' },
          { label: 'Wok Temp',     val: '502°C',  color: '#ffb800' },
          { label: 'Woks Firing',  val: '12',     color: '#00ffe0' },
        ].map((s, i) => (
          <div
            key={i}
            style={{
              padding: '0.6rem 1.4rem',
              borderRight: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem',
            }}
          >
            <span style={{ fontSize: '0.55rem', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', fontFamily: "'Space Mono',monospace" }}>
              {s.label}
            </span>
            <span style={{ fontFamily: "'Bebas Neue',cursive", fontSize: '1.2rem', lineHeight: 1, color: s.color, textShadow: `0 0 12px ${s.color}80` }}>
              {s.val}
            </span>
          </div>
        ))}
      </motion.div>

      {/* ── Steam ── */}
      <Steam />

      {/* ── Cityscape ── */}
      <Cityscape />

      {/* ── Scroll hint ── */}
      <div style={{
        position: 'absolute', bottom: '1.2rem', left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem',
        opacity: 0.3, animation: 'bob 2s ease-in-out infinite', zIndex: 4,
      }}>
        <span style={{ fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#00ffe0', fontFamily: "'Space Mono',monospace" }}>scroll</span>
        <div style={{ width: 1, height: 36, background: 'linear-gradient(to bottom, #00ffe0, transparent)' }} />
      </div>
    </section>
  )
}