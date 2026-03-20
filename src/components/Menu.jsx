import { useRef, memo } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MENU_ITEMS } from '@/data/menu'

gsap.registerPlugin(ScrollTrigger)

const GLOW_COLORS = { hot: '#ff2d55', cyan: '#00ffe0', amber: '#ffb800' }

const HeatDots = memo(({ level, color }) => (
  <div style={{ display:'flex', gap:4 }}>
    {Array.from({ length: 5 }, (_, i) => (
      <div
        key={i}
        style={{
          width: 7, height: 7, borderRadius: '50%',
          background: i < level ? color : 'rgba(255,255,255,0.1)',
          boxShadow: i < level ? `0 0 6px ${color}` : 'none',
          transition: 'background 0.3s',
        }}
      />
    ))}
  </div>
))
HeatDots.displayName = 'HeatDots'

const DishCard = memo(({ item }) => {
  const color   = GLOW_COLORS[item.type]
  const cardRef = useRef(null)

  const handleEnter = () => {
    gsap.to(cardRef.current, { y: -8, borderColor: color, duration: 0.3, ease:'power2.out' })
    gsap.to(cardRef.current.querySelector('.dish-glow'), { opacity: 1, duration: 0.3 })
  }
  const handleLeave = () => {
    gsap.to(cardRef.current, { y: 0, borderColor: '#1a1a33', duration: 0.3 })
    gsap.to(cardRef.current.querySelector('.dish-glow'), { opacity: 0, duration: 0.3 })
  }

  return (
    <div
      ref={cardRef}
      className="dish-card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      data-cursor
      style={{
        width: 285, flexShrink: 0,
        background: '#111122',
        border: '1px solid #1a1a33',
        overflow: 'hidden',
        cursor: 'none',
        transition: 'box-shadow 0.3s',
      }}
    >
      {/* Emoji hero */}
      <div style={{
        height: 170, position:'relative', overflow:'hidden',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize: '5rem',
        background: `radial-gradient(ellipse at center, rgba(${
          item.type==='hot' ? '255,45,85' : item.type==='cyan' ? '0,255,224' : '255,184,0'
        },0.08), transparent 70%)`,
      }}>
        <div
          className="dish-glow"
          style={{
            position:'absolute', inset:0, opacity:0,
            background: `radial-gradient(ellipse at center, rgba(${
              item.type==='hot' ? '255,45,85,0.25' : item.type==='cyan' ? '0,255,224,0.2' : '255,184,0,0.2'
            }), transparent 70%)`,
          }}
        />
        <span style={{ position:'relative', zIndex:1 }}>{item.emoji}</span>
        <div style={{
          position:'absolute', inset:0,
          background: 'linear-gradient(to bottom, transparent 50%, #111122)',
        }} />
      </div>

      {/* Info */}
      <div style={{ padding: '1.2rem' }}>
        <p style={{ fontSize:'0.62rem', letterSpacing:'0.2em', textTransform:'uppercase', color, marginBottom:'0.4rem' }}>
          {item.tag}
        </p>
        <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'1.65rem', letterSpacing:'0.04em', lineHeight:1, color:'#fff' }}>
          {item.name}
        </p>
        <p style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.35)', lineHeight:1.65, marginTop:'0.5rem', letterSpacing:'0.02em' }}>
          {item.desc}
        </p>
        <div style={{
          display:'flex', justifyContent:'space-between', alignItems:'center',
          marginTop:'1.2rem', paddingTop:'0.8rem',
          borderTop:'1px solid #1a1a33',
        }}>
          <span style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'1.6rem', color, textShadow:`0 0 10px ${color}40` }}>
            {item.price}
          </span>
          <HeatDots level={item.heat} color={color} />
        </div>
      </div>
    </div>
  )
})
DishCard.displayName = 'DishCard'

export default function Menu() {
  const sectionRef = useRef(null)
  const trackRef   = useRef(null)

  useGSAP(() => {
    gsap.from(trackRef.current.children, {
      x: 60, opacity: 0, duration: 0.7,
      stagger: 0.08, ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    })
    gsap.from('.menu-header-el', {
      y: 40, opacity: 0, duration: 0.8,
      stagger: 0.1, ease: 'power3.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
      },
    })
  }, { scope: sectionRef })

  return (
    <section
      id="menu"
      ref={sectionRef}
      style={{
        position:'relative', zIndex:1,
        padding: 'clamp(3rem,8vw,6rem) 0 clamp(3rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',
        background: '#05050a',
      }}
    >
      <div className="menu-header-el" style={{ paddingRight:'clamp(1.5rem,5vw,3rem)', marginBottom:'2.5rem' }}>
        <span className="section-label">// The Arsenal //</span>
        <h2 className="section-title">
          STREET<br />
          <span style={{ color:'#00ffe0' }}>MENU</span>
        </h2>
      </div>

      <div
        style={{
          overflowX: 'auto', paddingBottom: '1.5rem',
          scrollbarWidth: 'thin',
          scrollbarColor: '#ff2d55 #1a1a33',
          cursor: 'grab',
        }}
        onMouseDown={(e) => {
          const el = e.currentTarget
          el.style.cursor = 'grabbing'
          const startX = e.pageX - el.offsetLeft
          const scroll = el.scrollLeft
          const onMove = (ev) => { el.scrollLeft = scroll - (ev.pageX - el.offsetLeft - startX) }
          const onUp   = () => { el.style.cursor='grab'; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp) }
          window.addEventListener('mousemove', onMove)
          window.addEventListener('mouseup',   onUp)
        }}
      >
        <div ref={trackRef} style={{ display:'flex', gap:'1.5rem', width:'max-content', paddingRight:'clamp(1.5rem,5vw,3rem)' }}>
          {MENU_ITEMS.map((item) => (
            <DishCard key={item.id} item={item} />
          ))}
        </div>
      </div>

      <p style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.2)', marginTop:'1rem', paddingRight:'3rem', letterSpacing:'0.1em', textAlign:'center' }}>
        ← drag to explore →
      </p>
    </section>
  )
}
