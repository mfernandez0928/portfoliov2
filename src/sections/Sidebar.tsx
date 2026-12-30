import { useEffect, useState } from 'react'
import { Icon } from '../components/Icon.tsx'
import { content } from '../content/index.ts'
import { formatClock } from '../lib/clock.ts'
import { bookingHref, bookingIsExternal } from '../lib/links.ts'
import { setCollapsed, useCollapsed } from '../lib/collapsed.ts'
import { useScrollSpy } from '../lib/useScrollSpy.ts'

export type HeroTab = 'p1' | 'p2' | 'p3'

type Props = {
  open: boolean
  /** Off-screen mobile drawer: keep it out of the Tab order and screen readers. */
  inert?: boolean
  onClose: () => void
  onOpenTab: (tab: HeroTab) => void
}

const SPY_IDS = ['home', 'about', 'systems', 'apps', 'contact']

function useClock(zone: 'Asia/Manila' | 'Europe/Helsinki') {
  const [t, setT] = useState('--:--')
  useEffect(() => {
    const tick = () => setT(formatClock(new Date(), zone))
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [zone])
  return t
}

export function Sidebar({ open, inert, onClose, onOpenTab }: Props) {
  const { profile, systems } = content
  // index.html also sets html.col before paint to avoid a flash.
  const collapsed = useCollapsed()
  const [subOpen, setSubOpen] = useState(true)
  const active = useScrollSpy(SPY_IDS)
  const ph = useClock('Asia/Manila')
  const fi = useClock('Europe/Helsinki')

  useEffect(() => {
    document.documentElement.classList.toggle('col', collapsed)
  }, [collapsed])

  const toggle = () => setCollapsed(!collapsed)

  const onSystems = () => {
    if (collapsed && window.innerWidth > 900) {
      location.hash = '#systems'
      return
    }
    setSubOpen((o) => !o)
  }

  const tabLink = (tab: HeroTab) => () => {
    onOpenTab(tab)
    onClose()
  }

  const item = (id: string) => `it${active === id ? ' on' : ''}`
  const linkClose = () => onClose()

  return (
    <aside className="sb" id="sb" aria-label="Site navigation" data-open={open || undefined} inert={inert || undefined}>
      <div className="logo" role="img" aria-label="MarkDev">
        <img className="lm" src="/logo/mark.webp" alt="" width={143} height={96} />
        <img className="lw" src="/logo/wordmark.webp" alt="" width={522} height={72} />
      </div>
      <div className="prof">
        <img src={profile.avatar} alt={profile.name} width={46} height={46} />
        <div>
          <small>{profile.role}</small>
          <b>
            {profile.name}
            <Icon name="badge" className="vf" label="Verified" />
          </b>
        </div>
        <button type="button" className="x" aria-label="Close menu" onClick={onClose}>
          <Icon name="x" />
        </button>
      </div>
      <button type="button" className="tg" aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} aria-expanded={!collapsed} onClick={toggle}>
        <Icon name="chevL" />
      </button>

      <nav className="scroll" data-lenis-prevent>
        <div className="grp">MAIN</div>
        <a className={item('home')} href="#home" data-tip="Home" onClick={linkClose}>
          <Icon name="home" /><span className="lbl">Home</span>
        </a>
        <a className={item('about')} href="#about" data-tip="About" onClick={linkClose}>
          <Icon name="user" /><span className="lbl">About</span>
        </a>
        <button type="button" className={item('systems')} aria-expanded={subOpen} aria-controls="sysSub" data-tip="Sample systems" onClick={onSystems}>
          <Icon name="box" /><span className="lbl">Sample systems</span><Icon name="chevD" className="i chev" />
        </button>
        <div className={`sub${subOpen ? ' open' : ''}`} id="sysSub">
          {systems.map((s) => (
            <a key={s.id} href={`#sys-${s.id}`} onClick={linkClose}>
              {s.name} {s.isDemo && <small>demo</small>}
            </a>
          ))}
        </div>
        <a className={item('apps')} href="#apps" data-tip="My apps" onClick={linkClose}>
          <Icon name="grid" /><span className="lbl">My apps</span>
        </a>

        <div className="grp">WORK WITH ME</div>
        <a className="it" href="#work" data-tip="Services" onClick={tabLink('p2')}>
          <Icon name="layers" /><span className="lbl">Services</span>
        </a>
        <a className="it" href="#work" data-tip="How I work" onClick={tabLink('p3')}>
          <Icon name="route" /><span className="lbl">How I work</span>
        </a>
        <a className={item('contact')} href="#contact" data-tip="Contact" onClick={linkClose}>
          <Icon name="mail" /><span className="lbl">Contact</span>
        </a>
      </nav>

      <div className="foot">
        <div className="clocks">
          <span>PH <b>{ph}</b></span>
          <span>·</span>
          <span>FI <b>{fi}</b></span>
        </div>
        <a className="book" href={bookingHref} {...(bookingIsExternal ? { target: '_blank', rel: 'noopener' } : {})} onClick={linkClose}>
          <Icon name="cal" /><span>{content.contact.bookLabel}</span>
        </a>
      </div>
    </aside>
  )
}
