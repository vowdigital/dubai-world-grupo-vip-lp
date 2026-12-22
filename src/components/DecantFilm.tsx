import { useEffect, useRef } from 'react'
import poster from '../assets/media/decant-poster.webp'
import loop from '../assets/media/decant-loop.mp4'
import { gsap, MOTION_OK, useGSAP } from '../lib/gsap'

/**
 * Vídeo real da produção dos decants (Drive do cliente > VIDEOS), recortado sem as legendas.
 * Só carrega quando chega perto da tela e pausa fora dela.
 */
export function DecantFilm() {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = video.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src) el.src = loop
          el.play().catch(() => {
            /* autoplay bloqueado: fica o pôster */
          })
        } else {
          el.pause()
        }
      },
      { rootMargin: '200px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        // Leve aproximação enquanto o arco atravessa a tela.
        gsap.fromTo(
          video.current,
          { scale: 1.18 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })
    },
    { scope: frame },
  )

  return (
    <div
      ref={frame}
      className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-[1.25rem] bg-noite shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-gold/45"
    >
      <video
        ref={video}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Mãos com luvas transferindo perfume do frasco original para um decant da Dubai World"
        className="size-full object-cover"
      />
    </div>
  )
}
