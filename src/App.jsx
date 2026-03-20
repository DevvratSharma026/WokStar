import { lazy, Suspense } from 'react'
import { useLenis } from '@/hooks/useLenis'
import Cursor       from '@/components/Cursor'
import RainCanvas   from '@/components/RainCanvas'
import Navbar       from '@/components/Navbar'
import Hero         from '@/components/Hero'
import PageTransition from '@/components/PageTransition'

// Code-split heavy sections
const ChaosMeter    = lazy(() => import('@/components/ChaosMeter'))
const Menu          = lazy(() => import('@/components/Menu'))
const AIRecommender = lazy(() => import('@/components/AIRecommender'))
const Reservation   = lazy(() => import('@/components/Reservation'))
const Footer        = lazy(() => import('@/components/Footer'))

function SectionLoader() {
  return (
    <div style={{
      minHeight: '20vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{
        fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase',
        color: 'rgba(0,255,224,0.4)', fontFamily: "'Space Mono',monospace",
      }}>
        // loading //
      </span>
    </div>
  )
}

export default function App() {
  useLenis()

  return (
    <PageTransition>
      <Cursor />
      <RainCanvas />
      <Navbar />

      <main>
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <ChaosMeter />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Menu />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <AIRecommender />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Reservation />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
      </main>
    </PageTransition>
  )
}
