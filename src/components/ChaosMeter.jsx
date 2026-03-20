import { useEffect, useRef, useState, useCallback } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useInView } from '@/hooks/useInView'
import { CHAOS_DISHES } from '@/data/menu'

gsap.registerPlugin(ScrollTrigger)

const CHAOS_LEVELS = [
  { label: 'CHILL',            color: '#00ffe0', pct: 14 },
  { label: 'BUSY',             color: '#ffb800', pct: 34 },
  { label: 'HECTIC',           color: '#ff7700', pct: 57 },
  { label: 'CHAOS',            color: '#ff2d55', pct: 78 },
  { label: 'ABSOLUTE CHAOS 🔥', color: '#ff2d55', pct: 96 },
]

function CountUp({ target, duration = 1500 }) {
  const [val, setVal] = useState(0)
  const [ref, inView] = useInView()

  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      setVal(Math.floor(p * target))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, target, duration])

  return <span ref={ref}>{val.toLocaleString()}</span>
}

export default function ChaosMeter() {
  const sectionRef   = useRef(null)
  const gaugeRef     = useRef(null)
  const [tickerIdx, setTickerIdx]     = useState(0)
  const [tickerOpacity, setTickerOp]  = useState(1)
  const [lvIdx,  setLvIdx]   = useState(0)
  const [orders, setOrders]  = useState(1247 + Math.floor(Math.random() * 200))
  const [cooking,setCooking] = useState(8)
  const [customers,setCustomers] = useState(3891)
  const [temp,   setTemp]    = useState(380)
  const [pct,    setPct]     = useState(0)
  const intervalRef = useRef(null)

  // GSAP scroll entrance
  useGSAP(() => {
    gsap.from('.chaos-card', {
      y: 60, opacity: 0, duration: 0.8,
      stagger: 0.12, ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
      },
    })
  }, { scope: sectionRef })

  const tick = useCallback(() => {
    setOrders   ((v) => v + Math.floor(Math.random() * 3))
    setCooking  (() => 6 + Math.floor(Math.random() * 10))
    setCustomers((v) => v + Math.floor(Math.random() * 2))
    setTemp     (() => 320 + Math.floor(Math.random() * 200))
    setLvIdx    ((v) => Math.max(0, Math.min(4, v + (Math.random() > 0.5 ? 1 : -1) * (Math.random() < 0.2 ? 1 : 0))))
    setPct      (() => CHAOS_LEVELS[lvIdx].pct + (Math.random() * 10 - 5))
  }, [lvIdx])

  useEffect(() => {
    // Animate gauge on pct change
    if (gaugeRef.current) {
      gsap.to(gaugeRef.current, {
        width: `${Math.min(100, Math.max(5, pct))}%`,
        duration: 1, ease: 'power2.out',
      })
    }
  }, [pct])

  useEffect(() => {
    intervalRef.current = setInterval(tick, 2800)
    return () => clearInterval(intervalRef.current)
  }, [tick])

  useEffect(() => {
    const id = setInterval(() => {
      setTickerOp(0)
      setTimeout(() => {
        setTickerIdx((v) => (v + 1) % CHAOS_DISHES.length)
        setTickerOp(1)
      }, 300)
    }, 2200)
    return () => clearInterval(id)
  }, [])

  const lv = CHAOS_LEVELS[lvIdx]

  const cardStyle = (accentColor) => ({
    background: '#111122',
    border: `1px solid #1a1a33`,
    padding: '1.8rem',
    position: 'relative',
    overflow: 'hidden',
  })

  const topLine = (color) => ({
    position: 'absolute', top: 0, left: 0, right: 0, height: 1,
    background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
  })

  return (
    <section
      id="chaos"
      ref={sectionRef}
      style={{
        position: 'relative', zIndex: 1,
        padding: 'clamp(3rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',
        background: '#0d0d1a',
        borderTop: '1px solid rgba(255,45,85,0.15)',
        borderBottom: '1px solid rgba(0,255,224,0.1)',
      }}
    >
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <span className="section-label">// System Status //</span>
        <h2 className="section-title">
          LIVE KITCHEN<br />
          <span style={{ color: '#ff2d55' }}>CHAOS METER</span>
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem', marginTop: '2.5rem',
        }}>
          {/* Orders */}
          <div className="chaos-card" style={cardStyle('#ff2d55')}>
            <div style={topLine('#ff2d55')} />
            <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.5rem' }}>Orders Fired Today</p>
            <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'3.5rem', lineHeight:1, color:'#ff2d55', textShadow:'0 0 20px rgba(255,45,85,0.5)' }}>
              {orders.toLocaleString()}
            </p>
            <p style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.25)', marginTop:'0.3rem', letterSpacing:'0.1em' }}>and counting...</p>
          </div>

          {/* Cooking */}
          <div className="chaos-card" style={cardStyle('#00ffe0')}>
            <div style={topLine('#00ffe0')} />
            <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.5rem' }}>Currently Cooking</p>
            <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'3.5rem', lineHeight:1, color:'#00ffe0', textShadow:'0 0 20px rgba(0,255,224,0.5)' }}>
              {cooking}
            </p>
            <p style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.25)', marginTop:'0.3rem', letterSpacing:'0.1em' }}>simultaneous woks</p>
          </div>

          {/* Gauge — full width */}
          <div className="chaos-card" style={{ ...cardStyle(lv.color), gridColumn: '1 / -1' }}>
            <div style={topLine(lv.color)} />
            <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.4rem' }}>Kitchen Heat Level</p>
            <p style={{
              fontFamily: "'Bebas Neue',cursive", fontSize: '1.5rem',
              letterSpacing: '0.1em', color: lv.color,
              transition: 'color 0.5s', marginBottom: '1rem',
            }}>
              {lv.label}
            </p>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.05)', borderRadius: 0, overflow: 'hidden', marginBottom: '0.7rem' }}>
              <div
                ref={gaugeRef}
                style={{
                  height: '100%', width: '5%',
                  background: `linear-gradient(90deg, ${lv.color}, ${lv.color === '#ff2d55' ? '#ff6b00' : lv.color})`,
                  transition: 'background 0.5s',
                }}
              />
            </div>
            <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.6rem', letterSpacing:'0.1em', color:'rgba(255,255,255,0.25)', textTransform:'uppercase' }}>
              <span>chill</span><span>busy</span><span>hectic</span><span>chaos</span><span>absolute</span>
            </div>
          </div>

          {/* Live ticker */}
          <div className="chaos-card" style={{ ...cardStyle('transparent'), gridColumn: '1 / -1', borderImage: 'linear-gradient(90deg,#ff2d55,#00ffe0,#ffb800) 1' }}>
            <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg,#ff2d55,#00ffe0,#ffb800)' }} />
            <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.3rem' }}>Last Order Placed</p>
            <p style={{ fontSize:'0.6rem', letterSpacing:'0.15em', color:'rgba(255,255,255,0.25)', textTransform:'uppercase', marginBottom:'0.4rem' }}>// live feed //</p>
            <p style={{
              fontSize: '0.8rem', color: '#ffb800',
              letterSpacing: '0.05em', minHeight: '1.4em',
              opacity: tickerOpacity,
              transition: 'opacity 0.3s',
            }}>
              {CHAOS_DISHES[tickerIdx]}
            </p>
            <div style={{ display:'flex', gap:'3rem', marginTop:'1.5rem', flexWrap:'wrap' }}>
              <div>
                <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.3rem' }}>Happy Customers</p>
                <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'2.5rem', lineHeight:1, color:'#ffb800', textShadow:'0 0 15px rgba(255,184,0,0.4)' }}>
                  {customers.toLocaleString()}
                </p>
              </div>
              <div>
                <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'0.3rem' }}>Wok Temperature</p>
                <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'2.5rem', lineHeight:1, color:'#ff2d55', textShadow:'0 0 15px rgba(255,45,85,0.4)' }}>
                  {temp}°C
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
