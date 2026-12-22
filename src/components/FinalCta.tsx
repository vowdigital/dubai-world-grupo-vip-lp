import { InstagramLogoIcon } from '@phosphor-icons/react/dist/csr/InstagramLogo'
import { useRef } from 'react'
import { COMPANY, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'
import { BrandFilm } from './BrandFilm'
import { Isotype } from './brand/Isotype'
import { Wordmark } from './brand/Wordmark'
import { CtaButton } from './CtaButton'

export function FinalCta() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // Fecha como abriu: o aroma sobe de novo pelas colunas do isotipo.
        gsap.fromTo(
          '[data-iso="ribbon-guide"]',
          { strokeDashoffset: -1 },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: root.current, start: 'top 55%', once: true },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} id="final">
      <section
        aria-labelledby="final-titulo"
        className="relative flex min-h-[70svh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center lg:pb-20"
      >
        <Isotype className="h-28 w-auto lg:h-36" />
        <h2 id="final-titulo" className="mt-10 max-w-2xl text-[clamp(1.75rem,7.4vw,3.25rem)]">
          Entre antes da próxima oferta
        </h2>
        <p className="mt-5 max-w-sm text-[1.0625rem] text-bone/85 sm:text-lg">
          O link abre o grupo direto no seu WhatsApp.
        </p>
        <div className="mt-9">
          <CtaButton id="final-cta" location="final" />
        </div>
      </section>

      <BrandFilm />

      <footer className="border-t border-bone/15 px-6 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <Wordmark title="Dubai World" className="h-auto w-32 text-bone" />
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-[0.9375rem] text-bone/85 underline-offset-4 hover:text-bone hover:underline"
          >
            <InstagramLogoIcon aria-hidden="true" className="size-5" />
            {INSTAGRAM_HANDLE}
          </a>
          <p className="text-sm text-bone/70">
            {COMPANY.legalName}
            <br />
            CNPJ {COMPANY.cnpj}
          </p>
        </div>
      </footer>
    </div>
  )
}
