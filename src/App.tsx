import { useCallback, useEffect, useRef, useState } from 'react'
import { IconSprite } from './components/IconSprite.tsx'
import { useFocusTrap } from './lib/useFocusTrap.ts'
import { useMediaQuery } from './lib/useMediaQuery.ts'
import { initMotion } from './motion/motion.ts'
import { About } from './sections/About.tsx'
import { Apps } from './sections/Apps.tsx'
import { EndCta } from './sections/EndCta.tsx'
import { Footer } from './sections/Footer.tsx'
import { Hero } from './sections/Hero.tsx'
import { Systems } from './sections/Systems.tsx'
import { MobileBar } from './sections/MobileBar.tsx'
import { Sidebar, type HeroTab } from './sections/Sidebar.tsx'

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [tab, setTab] = useState<HeroTab>('p1')
  const menuBtn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)
  const close = useCallback(() => setNavOpen(false), [])
  const mobile = useMediaQuery('(max-width: 900px)')

  // Drawer only exists on mobile: close it if the window grows (rotate, resize).
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = () => {
      if (!mq.matches) setNavOpen(false)
    }
    mq.addEventListener?.('change', onChange)
    return () => mq.removeEventListener?.('change', onChange)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    html.classList.toggle('nav', navOpen)
    document.body.style.overflow = navOpen ? 'hidden' : ''
  }, [navOpen])

  useEffect(() => initMotion(), [])

  useFocusTrap(drawer, navOpen, menuBtn, close)

  return (
    <div id="app">
      <IconSprite />
      <MobileBar ref={menuBtn} open={navOpen} onOpen={() => setNavOpen(true)} />
      <div className="scrim" onClick={close} aria-hidden="true" />
      <div ref={drawer} style={{ display: 'contents' }}>
        <Sidebar open={navOpen} inert={mobile && !navOpen} onClose={close} onOpenTab={setTab} />
      </div>
      <div className="shell">
        <main className="wrap" id="main">
          <Hero activeTab={tab} onTab={setTab} />
          <About />
          <Systems />
          <section className="s" id="apps">
            <Apps />
            <EndCta />
          </section>
          <Footer />
        </main>
      </div>
    </div>
  )
}
