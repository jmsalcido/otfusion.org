import { useEffect, useRef } from 'react'
import { usePostHog } from 'posthog-js/react'
import { NewsletterLanding } from './NewsletterLanding'

function trackingContext(): Record<string, string> {
  const utms = Object.fromEntries(
    [...new URLSearchParams(window.location.search)].filter(([key]) => key.startsWith('utm_'))
  )
  try {
    if (Object.keys(utms).length) localStorage.setItem('otfusion_utms', JSON.stringify(utms))
    else return JSON.parse(localStorage.getItem('otfusion_utms') ?? '{}')
  } catch {
    // Attribution is optional when storage is blocked.
  }
  return utms
}

export const PensarClaroLanding = () => {
  const posthog = usePostHog()
  const context = useRef<Record<string, string> | null>(null)
  useEffect(() => {
    if (context.current) return
    context.current = { ...trackingContext(), page: 'pensar-claro' }
    posthog?.capture('signup_view', context.current)
  }, [posthog])
  return (
    <NewsletterLanding
      pensarClaro
      onSuccess={() => posthog?.capture('signup_submit', context.current ?? undefined)}
    />
  )
}
