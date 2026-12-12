import { useEffect, useLayoutEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function usePageScroll() {
  const { pathname, hash, key } = useLocation()
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'start' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (key !== 'default') document.querySelector('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])
}

// Read section positions on scroll so navigation also follows manual scrolling.
export function useActiveSection(selector: string) {
  const [active, setActive] = useState('')
  useEffect(() => {
    if (!selector) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector))
    const header = document.querySelector('header')
    const update = () => {
      const top = (header?.offsetHeight ?? 0) + 48
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atEnd
        ? sections.at(-1)
        : sections.filter((node) => node.getBoundingClientRect().top <= top).at(-1)
      setActive(current?.id ?? sections[0]?.id ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [selector])
  return active
}
