import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLocale } from '../../i18n/LocaleContext'
import { useActiveSection } from '../../lib/scrollToSection'
import { Icon } from '../common/Icon'

const Brand = () => (
  <Link className="brand" to="/">
    <svg viewBox="0 0 36 38" aria-hidden="true">
      {/* Use the orange channel of the existing mark as its alpha on the blue header. */}
      <defs>
        <filter id="mark" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 1  0 0 0 0 .51  0 0 0 0 .15  1.08 0 0 0 -.02"
          />
        </filter>
      </defs>
      <image
        href="/otfusionnewlogo.png"
        x="-12"
        y="-11"
        width="60"
        height="60"
        filter="url(#mark)"
      />
    </svg>
    José M. Salcido
  </Link>
)

export const Header = ({ newsletter = false }: { newsletter?: boolean }) => {
  const { locale, setLocale, t } = useLocale()
  const { pathname } = useLocation()
  const home = pathname === '/' || pathname === '/index.html'
  const active = useActiveSection(home ? 'main > section[id]' : '')
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const links = [
    { to: '/', name: t.nav.home, id: 'home' },
    { to: '/#expertise', name: t.nav.expertise, id: 'expertise' },
    { to: '/#ventures', name: t.nav.ventures, id: 'ventures' },
    { to: '/#timeline', name: t.nav.timeline, id: 'timeline' },
    { to: '/indie-hack', name: t.nav.indieHack, id: 'indie-hack' },
    { to: '/contact', name: t.nav.contact, id: 'contact' }
  ]
  useEffect(() => {
    if (!open) return
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false)
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])
  return (
    <header ref={header}>
      <a className="skip" href="#main">
        {t.nav.skip}
      </a>
      <div className="wrap bar">
        <Brand />
        {newsletter && (
          <Link className="back" to="/" aria-label={t.newsletter.backLink}>
            <Icon name="back" size={16} />
            {t.newsletter.backLink}
          </Link>
        )}
        <div className="languages" role="group" aria-label={t.nav.language}>
          {(['en', 'es'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              lang={lang}
              aria-pressed={locale === lang}
              onClick={() => setLocale(lang)}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>
        {!newsletter && (
          <>
            <button
              type="button"
              ref={toggle}
              className="menu"
              aria-controls="navigation"
              aria-label={t.nav.menu}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? 'close' : 'menu'} size={23} />
            </button>
            <nav id="navigation" className={open ? 'open' : ''} aria-label={t.nav.navigation}>
              {links.map(({ id, to, name }) => {
                const current = home ? active === id : pathname.replace(/\/$/, '') === to
                return (
                  <Link
                    key={id}
                    to={to}
                    onClick={() => setOpen(false)}
                    aria-current={current ? (home ? 'location' : 'page') : undefined}
                  >
                    {name}
                  </Link>
                )
              })}
            </nav>
          </>
        )}
      </div>
    </header>
  )
}
