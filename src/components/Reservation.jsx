import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid #1a1a33',
  color: '#fff',
  fontFamily: "'Space Mono', monospace",
  fontSize: '0.75rem',
  padding: '0.75rem 1rem',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
  borderRadius: 0,
  WebkitAppearance: 'none',
}

const labelStyle = {
  fontSize: '0.62rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: 'rgba(255,255,255,0.4)',
  display: 'block',
  marginBottom: '0.4rem',
}

function Field({ label, children }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      {children}
    </div>
  )
}

export default function Reservation() {
  const sectionRef = useRef(null)
  const [form, setForm]       = useState({ name:'', contact:'', date:'', time:'', size:'' })
  const [error, setError]     = useState('')
  const [submitted,setSubmit] = useState(false)

  useGSAP(() => {
    gsap.from('.res-col', {
      y:50, opacity:0, duration:0.9, stagger:0.15, ease:'power3.out',
      scrollTrigger:{ trigger:sectionRef.current, start:'top 75%' },
    })
  }, { scope: sectionRef })

  const focusIn  = (e) => { e.target.style.borderColor='#00ffe0'; e.target.style.boxShadow='0 0 0 2px rgba(0,255,224,0.08)' }
  const focusOut = (e) => { e.target.style.borderColor='#1a1a33'; e.target.style.boxShadow='none' }

  const set = (k) => (e) => setForm((v) => ({ ...v, [k]: e.target.value }))

  const submit = () => {
    if (!form.name.trim() || !form.time || !form.size) {
      setError('Fill in all required fields, warrior.')
      gsap.fromTo('.error-msg', { x:-6 }, { x:6, duration:0.08, repeat:5, yoyo:true, ease:'none', onComplete:() => gsap.set('.error-msg',{x:0}) })
      return
    }
    setError('')
    setSubmit(true)
  }

  return (
    <section
      id="reservation"
      ref={sectionRef}
      style={{
        position:'relative', zIndex:1,
        padding:'clamp(3rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',
        background:'#0d0d1a',
        borderTop:'1px solid rgba(0,255,224,0.1)',
      }}
    >
      <div style={{ maxWidth:920, margin:'0 auto' }}>
        <span className="section-label" style={{ textAlign:'center', display:'block' }}>// Access Terminal //</span>
        <h2 className="section-title" style={{ textAlign:'center', marginBottom:'3rem' }}>
          BOOK YOUR<br />
          <span style={{ color:'#ff2d55' }}>SEAT</span>
        </h2>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:'3rem', alignItems:'start' }}>

          {/* Terminal left col */}
          <div className="res-col">
            <div style={{
              background:'#000',
              border:'1px solid rgba(0,255,224,0.2)',
              overflow:'hidden',
            }}>
              <div style={{
                background:'rgba(0,255,224,0.05)',
                borderBottom:'1px solid rgba(0,255,224,0.1)',
                padding:'0.6rem 1rem',
                display:'flex', gap:'0.5rem', alignItems:'center',
              }}>
                {['#ff2d55','#ffb800','#2ecc71'].map((c,i) => (
                  <div key={i} style={{ width:8, height:8, borderRadius:'50%', background:c }} />
                ))}
                <span style={{ fontSize:'0.6rem', color:'rgba(255,255,255,0.3)', marginLeft:'0.5rem', letterSpacing:'0.1em' }}>
                  WOKSTAR_TERMINAL v2.077
                </span>
              </div>
              <div style={{ padding:'1.5rem', fontFamily:"'Space Mono',monospace", fontSize:'0.72rem', lineHeight:2, color:'rgba(0,255,224,0.7)' }}>
                {[
                  { prompt:'>', cmd:'system.check()', out:'STATUS: OPERATIONAL' },
                  { prompt:'>', cmd:'kitchen.status()', out:'WOKS: \u001b[31mFIRING\u001b[0m' },
                  { prompt:'>', cmd:'tables.available()', out:'SEATS: 12 OPEN' },
                  { prompt:'>', cmd:'reservation.init()', out:null },
                ].map((l, i) => (
                  <div key={i}>
                    <div style={{ display:'flex', gap:'0.5rem' }}>
                      <span style={{ color:'#ff2d55' }}>{l.prompt}</span>
                      <span style={{ color:'#fff' }}>{l.cmd}
                        {i === 3 && <span style={{
                          display:'inline-block', width:8, height:'1em',
                          background:'#00ffe0', verticalAlign:'text-bottom',
                          animation:'blink 0.8s step-end infinite', marginLeft:2,
                        }} />}
                      </span>
                    </div>
                    {l.out && (
                      <div style={{ paddingLeft:'1rem', color:'rgba(0,255,224,0.5)' }}>
                        {l.out.includes('FIRING')
                          ? <><span>WOKS: </span><span style={{ color:'#ff2d55' }}>FIRING</span></>
                          : l.out}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              marginTop:'1.5rem', padding:'1.2rem',
              border:'1px solid #1a1a33', background:'#111122',
            }}>
              <p style={{ fontSize:'0.62rem', letterSpacing:'0.15em', color:'rgba(255,255,255,0.3)', textTransform:'uppercase', marginBottom:'0.8rem' }}>
                // Location //
              </p>
              <p style={{ fontSize:'0.78rem', color:'rgba(255,255,255,0.6)', lineHeight:2 }}>
                42-B, Neon Alley<br />
                Connaught Place, New Delhi<br />
                <span style={{ color:'#00ffe0' }}>Open: 6PM — 4AM</span>
              </p>
            </div>
          </div>

          {/* Form right col */}
          <div className="res-col">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div key="form" initial={{opacity:1}} exit={{opacity:0,y:-20}} transition={{duration:0.3}}
                  style={{ display:'flex', flexDirection:'column', gap:'1.2rem' }}>
                  <Field label="Your Name *">
                    <input type="text" placeholder="Enter callsign..." value={form.name}
                      onChange={set('name')} onFocus={focusIn} onBlur={focusOut} style={inputStyle} />
                  </Field>
                  <Field label="Contact">
                    <input type="text" placeholder="+91 XXXXXXXXXX" value={form.contact}
                      onChange={set('contact')} onFocus={focusIn} onBlur={focusOut} style={inputStyle} />
                  </Field>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                    <Field label="Date">
                      <input type="date" value={form.date}
                        onChange={set('date')} onFocus={focusIn} onBlur={focusOut}
                        style={{ ...inputStyle, colorScheme:'dark' }} />
                    </Field>
                    <Field label="Time *">
                      <select value={form.time} onChange={set('time')}
                        onFocus={focusIn} onBlur={focusOut} style={{ ...inputStyle, cursor:'none' }}>
                        <option value="">Select time</option>
                        {['6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM','11:00 PM','12:00 AM','1:00 AM'].map((t) => (
                          <option key={t} value={t} style={{ background:'#0d0d1a' }}>{t}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field label="Party Size *">
                    <select value={form.size} onChange={set('size')}
                      onFocus={focusIn} onBlur={focusOut} style={{ ...inputStyle, cursor:'none' }}>
                      <option value="">How many?</option>
                      {[
                        '1 — Solo Operator','2 — Two Hungry Souls',
                        '3-4 — Small Crew','5-8 — Full Gang','9+ — Private Chaos',
                      ].map((s) => (
                        <option key={s} value={s} style={{ background:'#0d0d1a' }}>{s}</option>
                      ))}
                    </select>
                  </Field>

                  {error && (
                    <p className="error-msg" style={{ fontSize:'0.68rem', color:'#ff2d55', letterSpacing:'0.08em' }}>
                      ⚠ {error}
                    </p>
                  )}

                  <button
                    onClick={submit}
                    data-cursor
                    className="clip-skew"
                    style={{
                      fontFamily:"'Bebas Neue',cursive",
                      fontSize:'1.25rem', letterSpacing:'0.15em',
                      color:'#05050a', background:'#ff2d55',
                      border:'none', padding:'1rem',
                      cursor:'none', transition:'background 0.3s',
                      marginTop:'0.3rem',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background='#00ffe0'}
                    onMouseLeave={(e) => e.currentTarget.style.background='#ff2d55'}
                  >
                    REQUEST ACCESS →
                  </button>
                </motion.div>
              ) : (
                <motion.div key="success"
                  initial={{ opacity:0, scale:0.9 }}
                  animate={{ opacity:1, scale:1   }}
                  transition={{ duration:0.5, ease:[0.22,1,0.36,1] }}
                  style={{ textAlign:'center', padding:'3rem 1rem' }}
                >
                  <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'4rem', lineHeight:1, color:'#00ffe0', textShadow:'0 0 30px #00ffe0', marginBottom:'1rem' }}>
                    ACCESS<br />GRANTED
                  </p>
                  <p style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.45)', letterSpacing:'0.1em', lineHeight:1.8 }}>
                    Reservation confirmed, <span style={{ color:'#ffb800' }}>{form.name}</span>.<br />
                    {form.time && `See you at ${form.time}.`}<br />
                    Prepare for absolute chaos.
                  </p>
                  <button
                    onClick={() => { setSubmit(false); setForm({ name:'',contact:'',date:'',time:'',size:'' }) }}
                    data-cursor
                    style={{
                      marginTop:'2rem', background:'none',
                      border:'1px solid rgba(255,255,255,0.2)',
                      color:'rgba(255,255,255,0.4)',
                      fontFamily:"'Space Mono',monospace",
                      fontSize:'0.65rem', letterSpacing:'0.15em',
                      textTransform:'uppercase', padding:'0.6rem 1.4rem',
                      cursor:'none', transition:'all 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor='#ff2d55'; e.currentTarget.style.color='#ff2d55' }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor='rgba(255,255,255,0.2)'; e.currentTarget.style.color='rgba(255,255,255,0.4)' }}
                  >
                    Make another reservation
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
            <style>{`@keyframes blink{50%{opacity:0}}`}</style>
          </div>
        </div>
      </div>
    </section>
  )
}
