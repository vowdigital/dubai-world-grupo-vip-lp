import { useRef } from 'react'
import { MARK_LEVELS } from '../data/vial'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { Vial } from './Vial'

/*
  As vantagens seguem a ordem em que um perfume se revela na pele:
  saída (o que se sente na hora), coração e fundo (o que fica).
*/
const NOTES = [
  {
    note: 'Nota de saída',
    title: 'Cupons só do grupo',
    text: 'Descontos que não aparecem no site nem no Instagram.',
  },
  {
    note: 'Nota de coração',
    title: 'Lançamentos em primeira mão',
    text: 'Você conhece as novidades antes de chegarem à vitrine.',
  },
  {
    note: 'Nota de fundo',
    title: 'Ofertas relâmpago e reposições',
    text: 'O aviso chega na hora, antes de esgotar.',
  },
]

export function Benefits() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-note]')
        const marks = gsap.utils.toArray<SVGLineElement>('[data-vial="mark"]')

        gsap.set(items, { opacity: 0.3 })
        gsap.set(marks, { strokeOpacity: 0.3 })

        // Cada vantagem acende quando o líquido chega à sua marca no frasco.
        const lit = items.map(() => false)
        const light = (level: number) => {
          items.forEach((item, i) => {
            const on = level >= MARK_LEVELS[i]
            if (on === lit[i]) return
            lit[i] = on
            gsap.to(item, { opacity: on ? 1 : 0.3, duration: 0.5, ease: 'power2.out', overwrite: true })
            gsap.to(marks[i], {
              strokeOpacity: on ? 1 : 0.3,
              stroke: on ? '#e7a754' : '#ebdfcf',
              duration: 0.4,
              overwrite: true,
            })
          })
        }

        // O decant enche do primeiro ao último item.
        gsap.fromTo(
          '[data-vial="liquid"]',
          { scaleY: 0.02 },
          {
            scaleY: 1,
            ease: 'none',
            onUpdate() {
              light(this.progress())
            },
            scrollTrigger: {
              trigger: '[data-notes]',
              start: 'top 80%',
              end: 'bottom 64%',
              scrub: 0.5,
            },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="vantagens" aria-labelledby="vantagens-titulo" className="relative pt-20 pb-6 lg:pt-32 lg:pb-12">
      <div className="notes-grid mx-auto max-w-6xl px-6">
        <div className="[grid-area:head] pb-6 lg:pb-0">
          <h2
            id="vantagens-titulo"
            className="max-w-md text-[clamp(1.625rem,6.4vw,2.75rem)] lg:sticky lg:top-[38svh]"
          >
            O que chega no seu WhatsApp
          </h2>
        </div>

        <div className="[grid-area:vial]">
          <div className="sticky top-[calc(50svh-8rem)] lg:top-[calc(50svh-14rem)]">
            <Vial className="h-auto w-full drop-shadow-[0_12px_30px_rgba(0,0,0,0.45)]" />
          </div>
        </div>

        <ol data-notes className="[grid-area:list] m-0 list-none p-0">
          {NOTES.map((n) => (
            <li
              key={n.note}
              data-note
              className="flex min-h-[50svh] flex-col justify-center py-8 lg:min-h-[62svh]"
            >
              <p className="text-[0.9375rem] font-medium text-gold">{n.note}</p>
              <h3 className="mt-2 text-[clamp(1.375rem,5.4vw,2.125rem)] text-bone">{n.title}</h3>
              <p className="mt-3 max-w-sm text-base text-bone/85 lg:text-lg">{n.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
