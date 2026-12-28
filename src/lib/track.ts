declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Registra o clique no botão do grupo no dataLayer (GTM) e no gtag.
 * O Pixel da Meta (PageView e Lead) é disparado só pelo GTM: não chamar fbq aqui, senão duplica.
 */
export function trackGroupClick(location: string) {
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event: 'grupo_vip_click', cta_location: location })
  window.gtag?.('event', 'generate_lead', { cta_location: location })
}
