import { SpeakerHighIcon } from '@phosphor-icons/react/dist/csr/SpeakerHigh'
import { SpeakerSlashIcon } from '@phosphor-icons/react/dist/csr/SpeakerSlash'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import film1080 from '../assets/media/colecao-dubai-1080.mp4'
import film720 from '../assets/media/colecao-dubai-720.mp4'
import poster from '../assets/media/colecao-dubai-poster.webp'

/**
 * Filme da Coleção Dubai (Maison Asrar), enviado pelo cliente em 4K e convertido para a web.
 * Carrega só perto da tela, toca sem som e pausa fora dela; o botão liga o som do início.
 * Com movimento reduzido não toca sozinho: ficam os controles do navegador.
 */
export function BrandFilm() {
  const reduced = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const el = video.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src) el.src = el.clientWidth * window.devicePixelRatio > 1300 ? film1080 : film720
          if (!reduced) {
            el.play().catch(() => {
              /* autoplay bloqueado: fica o pôster */
            })
          }
        } else {
          el.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduced])

  const toggleSound = () => {
    const el = video.current
    if (!el) return
    if (el.muted) {
      // Com som, o filme recomeça para ser ouvido inteiro.
      el.currentTime = 0
      el.muted = false
      el.play().catch(() => {})
    } else {
      el.muted = true
    }
    setMuted(el.muted)
  }

  return (
    <section aria-label="Filme da Coleção Dubai" className="px-4 pb-20 sm:px-6 lg:pb-28">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-[1.25rem] bg-noite shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-gold/45"
      >
        <video
          ref={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          controls={!!reduced}
          aria-label="Filme da Coleção Dubai: perfumes Dubai London, Dubai Milano e Dubai Miami em frascos de globo dourado"
          className="size-full object-cover"
        />
        {!reduced && (
          // No celular fica só o ícone, para não cobrir os textos do filme.
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? 'Ativar som' : 'Desativar som'}
            className="absolute right-2.5 bottom-2.5 inline-flex size-11 touch-manipulation items-center justify-center gap-2 rounded-full bg-noite/70 text-[0.9375rem] text-bone ring-1 ring-bone/25 backdrop-blur-sm transition-colors hover:bg-noite/90 sm:right-4 sm:bottom-4 sm:w-auto sm:px-4"
          >
            {muted ? (
              <SpeakerSlashIcon aria-hidden="true" className="size-5" />
            ) : (
              <SpeakerHighIcon aria-hidden="true" className="size-5" />
            )}
            <span aria-hidden="true" className="hidden sm:inline">
              {muted ? 'Ativar som' : 'Desativar som'}
            </span>
          </button>
        )}
      </motion.div>
    </section>
  )
}
