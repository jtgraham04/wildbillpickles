import posthog from 'posthog-js'

let posthogInstance = null

export function initPostHog() {
  const apiKey = import.meta.env.VITE_POSTHOG_KEY
  const host = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

  if (!apiKey) {
    console.warn('PostHog API key not found. Analytics disabled.')
    return null
  }

  const allowedDomains = ['localhost', 'www.wildbillpickles.com', 'wildbillpickles.com']
  const currentDomain = window.location.hostname

  if (!allowedDomains.includes(currentDomain)) {
    console.log('PostHog disabled for:', currentDomain)
    return null
  }

  posthogInstance = posthog.init(apiKey, {
    api_host: host,
    loaded: (ph) => {
      if (import.meta.env.DEV) {
        console.log('PostHog initialized')
      }
    }
  })

  return posthogInstance
}

export function getPostHog() {
  return posthogInstance
}
