import posthog from 'posthog-js/dist/module.slim'
import { AnalyticsExtensions } from 'posthog-js/dist/extension-bundles'

export function initAnalytics(key: string) {
  posthog.init(key, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    extensionClasses: {
      autocapture: AnalyticsExtensions.autocapture,
      historyAutocapture: AnalyticsExtensions.historyAutocapture,
      heatmaps: AnalyticsExtensions.heatmaps,
    },
  })
  return posthog
}
