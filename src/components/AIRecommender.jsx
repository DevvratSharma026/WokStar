import { useState, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MENU_ITEMS } from '@/data/menu'

gsap.registerPlugin(ScrollTrigger)

const MOODS = [
  { label: "I'm absolutely STARVING", value: 'hungry',     emoji: '🤤' },
  { label: 'Something comforting',    value: 'comfort',    emoji: '🤗' },
  { label: 'I want an adventure',     value: 'adventurous',emoji: '🔥' },
  { label: 'Late-night fuel',         value: 'late-night', emoji: '🌙' },
  { label: 'Quick bite only',         value: 'quick-bite', emoji: '⚡' },
]

const GLOW = { hot: '#ff2d55', cyan: '#00ffe0', amber: '#ffb800' }

const ResultCard = memo(({ item, delay }) => {
  const color = GLOW[item.type]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1,  y: 0  }}
      transition={{ duration: 0.5, delay }}
      style={{
        background: '#111122', border: `1px solid ${color}40`,
        padding: '1.2rem', position: 'relative', overflow: 'hidden',
        boxShadow: `0 0 20px ${color}15`,
      }}
    >
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:1,
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
      }} />
      <div style={{ display:'flex', gap:'1rem', alignItems:'flex-start' }}>
        <span style={{ fontSize:'2.5rem', flexShrink:0 }}>{item.emoji}</span>
        <div style={{ flex:1 }}>
          <p style={{ fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color, marginBottom:'0.3rem' }}>{item.tag}</p>
          <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'1.4rem', lineHeight:1, color:'#fff', marginBottom:'0.4rem' }}>{item.name}</p>
          <p style={{ fontSize:'0.65rem', color:'rgba(255,255,255,0.35)', lineHeight:1.6, letterSpacing:'0.02em' }}>{item.desc}</p>
          <p style={{ fontFamily:"'Bebas Neue',cursive", fontSize:'1.3rem', color, marginTop:'0.6rem' }}>{item.price}</p>
        </div>
      </div>
    </motion.div>
  )
})
ResultCard.displayName = 'ResultCard'

// Simulated AI stream using the Anthropic API
async function* streamRecommendation(mood, dishes, signal) {
  const prompt = `You are WOKSTAR's cyberpunk AI food bot. A customer says their mood is: "${mood}".
Available dishes: ${dishes.map((d, i) => `${i + 1}. ${d.name} (${d.tag}, spice: ${d.spice}, tags: ${d.tags.join(', ')})`).join('; ')}.
Respond in 2-3 punchy sentences. Recommend 1-2 specific dishes by name, explain why they match the mood. Keep it energetic, street-food-hype tone. Use no markdown. Max 60 words.`

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 150,
      stream: true,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!res.ok) throw new Error('API error')
  const reader = res.body.getReader()
  const decoder = new TextDecoder()

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    const chunk = decoder.decode(value)
    const lines = chunk.split('\n').filter((l) => l.startsWith('data: '))
    for (const line of lines) {
      try {
        const data = JSON.parse(line.slice(6))
        if (data.type === 'content_block_delta' && data.delta?.text) {
          yield data.delta.text
        }
      } catch {}
    }
  }
}

export default function AIRecommender() {
  const sectionRef    = useRef(null)
  const [step,        setStep]        = useState('pick')   // pick | loading | result
  const [selectedMood,setSelectedMood]= useState(null)
  const [aiText,      setAiText]      = useState('')
  const [recommended, setRecommended] = useState([])
  const abortRef      = useRef(null)

  useGSAP(() => {
    gsap.from('.ai-header-el', {
      y:40, opacity:0, duration:0.8, stagger:0.1, ease:'power3.out',
      scrollTrigger:{ trigger:sectionRef.current, start:'top 80%' },
    })
  }, { scope: sectionRef })

  const handleMoodSelect = useCallback(async (mood) => {
    setSelectedMood(mood)
    setStep('loading')
    setAiText('')

    const matched = MENU_ITEMS.filter((d) => d.mood.includes(mood.value)).slice(0, 3)
    setRecommended(matched.length ? matched : MENU_ITEMS.slice(0, 2))

    abortRef.current?.abort()
    abortRef.current = new AbortController()

    try {
      let full = ''
      for await (const chunk of streamRecommendation(mood.label, MENU_ITEMS, abortRef.current.signal)) {
        full += chunk
        setAiText(full)
      }
      setStep('result')
    } catch (e) {
      if (e.name !== 'AbortError') {
        // Fallback copy if API fails
        setAiText(`${matched[0]?.name ?? 'Dragon Ramen Bowl'} is calling your name tonight. Maximum flavour, zero compromise — exactly what this mood demands. Step up.`)
        setStep('result')
      }
    }
  }, [])

  const reset = () => { setStep('pick'); setSelectedMood(null); setAiText(''); setRecommended([]) }

  return (
    <section
      id="ai"
      ref={sectionRef}
      style={{
        position:'relative', zIndex:1,
        padding:'clamp(3rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',
        background:'#05050a',
        borderTop:'1px solid rgba(255,184,0,0.12)',
      }}
    >
      <div style={{ maxWidth:900, margin:'0 auto' }}>
        <div className="ai-header-el">
          <span className="section-label">// Neural Stomach //</span>
          <h2 className="section-title">
            AI DISH<br />
            <span style={{ color:'#ffb800' }}>RECOMMENDER</span>
          </h2>
          <p style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.35)', marginTop:'0.8rem', letterSpacing:'0.06em', lineHeight:1.7 }}>
            Tell us your mood. Our cyberpunk AI picks the perfect dish.
          </p>
        </div>

        <div style={{ marginTop:'3rem' }}>
          <AnimatePresence mode="wait">

            {/* STEP 1: Mood picker */}
            {step === 'pick' && (
              <motion.div key="pick" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} transition={{duration:0.4}}>
                <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:'1.2rem' }}>
                  What's your vibe right now?
                </p>
                <div style={{ display:'flex', flexWrap:'wrap', gap:'1rem' }}>
                  {MOODS.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => handleMoodSelect(m)}
                      data-cursor
                      style={{
                        background:'#111122', border:'1px solid #1a1a33',
                        color:'rgba(255,255,255,0.7)',
                        fontFamily:"'Space Mono',monospace",
                        fontSize:'0.72rem', letterSpacing:'0.06em',
                        padding:'0.8rem 1.4rem',
                        cursor:'none', transition:'all 0.2s',
                        display:'flex', alignItems:'center', gap:'0.6rem',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.borderColor='#ffb800'; e.currentTarget.style.color='#ffb800'; e.currentTarget.style.background='rgba(255,184,0,0.06)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.borderColor='#1a1a33'; e.currentTarget.style.color='rgba(255,255,255,0.7)'; e.currentTarget.style.background='#111122' }}
                    >
                      <span style={{ fontSize:18 }}>{m.emoji}</span>
                      {m.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Loading */}
            {step === 'loading' && (
              <motion.div key="loading" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{ padding:'2rem 0' }}>
                <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#ffb800', marginBottom:'1rem' }}>
                  // Scanning neural database...
                </p>
                <div style={{ display:'flex', gap:6, alignItems:'center' }}>
                  {[0,1,2,3,4].map((i) => (
                    <div key={i} style={{
                      width:8, height:8, background:'#ffb800', borderRadius:'50%',
                      animation:`loadDot 1.2s ${i*0.15}s ease-in-out infinite`,
                    }} />
                  ))}
                </div>
                <style>{`@keyframes loadDot{0%,80%,100%{transform:scale(0.4);opacity:0.3}40%{transform:scale(1);opacity:1}}`}</style>
              </motion.div>
            )}

            {/* STEP 3: Result */}
            {step === 'result' && (
              <motion.div key="result" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
                {/* Terminal AI output */}
                <div style={{
                  background:'#000', border:'1px solid rgba(255,184,0,0.3)',
                  padding:'1.5rem', marginBottom:'2rem', position:'relative',
                }}>
                  <div style={{
                    position:'absolute', top:0, left:0, right:0, height:1,
                    background:'linear-gradient(90deg,transparent,#ffb800,transparent)',
                  }} />
                  <p style={{ fontSize:'0.6rem', letterSpacing:'0.15em', color:'rgba(255,184,0,0.5)', textTransform:'uppercase', marginBottom:'0.8rem' }}>
                    &gt; WOKSTAR_AI v2.077 — mood: {selectedMood?.label}
                  </p>
                  <p style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.85)', lineHeight:1.8, letterSpacing:'0.03em' }}>
                    {aiText}
                    {aiText.length > 0 && (
                      <span style={{ display:'inline-block', width:8, height:'1em', background:'#ffb800', verticalAlign:'text-bottom', animation:'blink 0.8s step-end infinite', marginLeft:2 }} />
                    )}
                  </p>
                </div>

                {/* Recommended dishes */}
                <p style={{ fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(255,255,255,0.35)', marginBottom:'1rem' }}>
                  // Recommended for you //
                </p>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:'1rem', marginBottom:'2rem' }}>
                  {recommended.map((item, i) => (
                    <ResultCard key={item.id} item={item} delay={i * 0.1} />
                  ))}
                </div>

                <button
                  onClick={reset}
                  data-cursor
                  style={{
                    background:'none', border:'1px solid rgba(255,255,255,0.15)',
                    color:'rgba(255,255,255,0.5)',
                    fontFamily:"'Space Mono',monospace",
                    fontSize:'0.68rem', letterSpacing:'0.15em', textTransform:'uppercase',
                    padding:'0.6rem 1.4rem', cursor:'none', transition:'all 0.2s',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor='#ff2d55'; e.currentTarget.style.color='#ff2d55' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor='rgba(255,255,255,0.15)'; e.currentTarget.style.color='rgba(255,255,255,0.5)' }}
                >
                  ← Try again
                </button>

                <style>{`@keyframes blink{50%{opacity:0}}`}</style>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
