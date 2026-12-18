import Lenis from 'lenis'
import { useEffect } from 'react'
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '../lib/gsap'
import { smoke } from '../lib/smoke'

type Mood = { intensity: number; warmth: number; gather: number }

/** Fumaça no topo da página. */
const HERO: Mood = { intensity: 1, warmth: 0.85, gather: 0 }

/** Como a fumaça deve estar quando cada seção chega ao centro da tela. */
const MOODS: (Mood & { selector: string })[] = [
  { selector: '#vantagens', intensity: 0.55, warmth: 0.45, gather: 0 },
  { selector: '#produtos', intensity: 0.45, warmth: 0.8, gather: 0 },
  { selector: '#final', intensity: 0.6, warmth: 1, gather: 1 },
]

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * Liga a rolagem à atmosfera: a fumaça sobe com a página e muda de densidade
 * e cor de seção em seção. Com movimento liberado, a rolagem é suavizada (Lenis).
 */
export function useAtmosphere() {
  useEffect(() => {
    const sections = MOODS.map((mood) => ({ mood, el: document.querySelector<HTMLElement>(mood.selector) }))

    const update = () => {
      const vh = window.innerHeight
      smoke.scroll = window.scrollY / vh

      let { intensity, warmth, gather } = HERO
      for (const { mood, el } of sections) {
        if (!el) continue
        // 0 quando a seção desponta na base da tela, 1 quando chega ao terço superior.
        const t = clamp01((vh * 0.95 - el.getBoundingClientRect().top) / (vh * 0.6))
        intensity = mix(intensity, mood.intensity, t)
        warmth = mix(warmth, mood.warmth, t)
        gather = mix(gather, mood.gather, t)
      }
      smoke.intensity = intensity
      smoke.warmth = warmth
      smoke.gather = gather
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useGSAP(() => {
    // As fontes mudam a altura dos textos: recalcula os gatilhos de scroll quando elas chegam.
    document.fonts.ready.then(() => ScrollTrigger.refresh())

    const mm = gsap.matchMedia()

    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.11 })
      lenis.on('scroll', ScrollTrigger.update)
      const raf = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)

      return () => {
        gsap.ticker.remove(raf)
        lenis.destroy()
      }
    })
  })
}
