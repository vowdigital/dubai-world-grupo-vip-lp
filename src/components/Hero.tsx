import { Fragment, useRef } from 'react'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { Isotype } from './brand/Isotype'
import { Wordmark } from './brand/Wordmark'
import { CtaButton } from './CtaButton'

const HEADLINE = 'Ofertas e lançamentos de perfumes árabes antes de todo mundo'

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        // Abertura: as colunas se erguem, o aroma sobe por elas, e o texto surge da fumaça.
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
        intro
          .from('[data-iso="pillars"]', {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 1,
            ease: 'power2.out',
          })
          .fromTo(
            '[data-iso="ribbon-guide"]',
            { strokeDashoffset: -1 },
            { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut' },
            0.25,
          )
          .from('[data-hero="wordmark"]', { opacity: 0, y: 10, duration: 0.9 }, 0.7)
          .from(
            '[data-hero="word"]',
            {
              opacity: 0,
              y: 14,
              filter: 'blur(10px)',
              duration: 0.9,
              stagger: 0.055,
              clearProps: 'filter',
            },
            0.85,
          )
          .from('[data-hero="fade"]', { opacity: 0, y: 12, duration: 0.8, stagger: 0.12 }, 1.45)

        // Ao rolar, o conteúdo se dissolve na fumaça.
        gsap.to('[data-hero="content"]', {
          yPercent: -8,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom 35%',
            scrub: true,
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <header
      ref={root}
      className="relative flex min-h-svh flex-col items-center justify-center px-6 pt-12 pb-24 text-center short:pt-6 short:pb-8"
    >
      <div data-hero="content" className="flex w-full max-w-3xl flex-col items-center">
        <div className="flex flex-col items-center">
          <Isotype className="h-24 w-auto sm:h-28 lg:h-32 short:h-16 short:lg:h-20" />
          <div data-hero="wordmark">
            <Wordmark title="Dubai World" className="mt-5 h-auto w-44 text-bone sm:w-52 short:mt-3 short:w-36 short:lg:w-44" />
          </div>
        </div>

        <h1
          aria-label={HEADLINE}
          className="mt-10 text-[clamp(1.75rem,7.4vw,3.5rem)] text-bone sm:mt-12 short:mt-6 short:text-[clamp(1.5rem,6.6vw,2.75rem)]"
        >
          {HEADLINE.split(' ').map((word, i) => (
            <Fragment key={i}>
              <span aria-hidden="true" data-hero="word" className="inline-block">
                {word}
              </span>{' '}
            </Fragment>
          ))}
        </h1>

        <p data-hero="fade" className="mt-6 max-w-md text-[1.0625rem] text-bone/85 sm:text-lg short:mt-4 short:text-base">
          Entre no grupo VIP da Dubai World e receba tudo em primeira mão, direto no seu WhatsApp.
        </p>

        <div data-hero="fade" className="mt-9 flex flex-col items-center gap-4 short:mt-6 short:gap-3">
          <CtaButton id="hero-cta" location="hero" />
          <p className="text-sm text-bone/70">Gratuito. Você sai quando quiser.</p>
        </div>
      </div>
    </header>
  )
}
