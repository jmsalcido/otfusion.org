async function loadAnalytics() {
  const key = import.meta.env.VITE_PUBLIC_POSTHOG_KEY
  if (!key) return

  const { initAnalytics } = await import('./posthog')
  return initAnalytics(key)
}

let client: ReturnType<typeof loadAnalytics> | undefined

export function startAnalytics() {
  return client ??= loadAnalytics().catch(() => undefined)
}

// Keep signup events in order even if the SDK is still downloading.
export async function capture(event: string, properties?: Record<string, string>) {
  const posthog = await startAnalytics()
  posthog?.capture(event, properties)
}
