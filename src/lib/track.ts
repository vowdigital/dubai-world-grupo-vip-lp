import { META_PIXEL_ID } from '../config'

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  loaded?: boolean
  version?: string
  push?: unknown
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    fbq?: Fbq
    _fbq?: Fbq
    gtag?: (...args: unknown[]) => void
  }
}

/** Carrega o Pixel da Meta apenas se VITE_META_PIXEL_ID estiver definido. */
export function initPixel() {
  if (!META_PIXEL_ID || window.fbq) return

  const fbq: Fbq = Object.assign(
    (...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args)
      else fbq.queue.push(args)
    },
    { queue: [] as unknown[][], loaded: true, version: '2.0' },
  )
  fbq.push = fbq
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  fbq('init', META_PIXEL_ID)
  fbq('track', 'PageView')
}

/**
 * Registra o clique no botão do grupo.
 * Envia para o que estiver instalado: dataLayer (GTM), Pixel da Meta e gtag.
 */
export function trackGroupClick(location: string) {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event: 'grupo_vip_click', cta_location: location })
  window.fbq?.('track', 'Lead', { content_name: 'Grupo VIP', cta_location: location })
  window.gtag?.('event', 'generate_lead', { cta_location: location })
}
