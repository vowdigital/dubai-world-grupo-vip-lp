import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CtaButton } from './CtaButton'

/**
 * Botão flutuante: aparece depois que o botão do topo sai da tela
 * e some quando a chamada final (que tem o próprio botão) entra.
 */
export function StickyCta() {
  const reduced = useReducedMotion()
  const [heroCtaVisible, setHeroCtaVisible] = useState(true)
  const [finalVisible, setFinalVisible] = useState(false)

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta')
    const final = document.getElementById('final')
    if (!heroCta || !final) return

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === heroCta) setHeroCtaVisible(entry.isIntersecting)
        if (entry.target === final) setFinalVisible(entry.isIntersecting)
      }
    })
    observer.observe(heroCta)
    observer.observe(final)
    return () => observer.disconnect()
  }, [])

  const show = !heroCtaVisible && !finalVisible

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: 32, transition: { duration: 0.2 } }}
          transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center bg-linear-to-t from-noite/85 to-noite/0 px-4 pt-10 pb-[max(1rem,env(safe-area-inset-bottom))] sm:justify-end sm:bg-none sm:px-6"
        >
          <CtaButton location="sticky" size="md" className="pointer-events-auto w-full max-w-sm sm:w-auto" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
