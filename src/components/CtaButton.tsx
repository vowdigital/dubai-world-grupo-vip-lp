import { motion, useReducedMotion } from 'framer-motion'
import { GROUP_URL, isGroupLinkPending } from '../config'
import { trackGroupClick } from '../lib/track'
import { WhatsAppLogo } from './brand/WhatsAppLogo'

type Props = {
  /** Onde o botão está na página (vai para o evento de clique). */
  location: 'hero' | 'final' | 'sticky'
  size?: 'lg' | 'md'
  id?: string
  className?: string
}

/** Único botão da página: leva ao convite do grupo VIP no WhatsApp. */
export function CtaButton({ location, size = 'lg', id, className = '' }: Props) {
  const reduced = useReducedMotion()

  return (
    <motion.a
      id={id}
      href={isGroupLinkPending ? undefined : GROUP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={isGroupLinkPending || undefined}
      onClick={() => {
        if (!isGroupLinkPending) trackGroupClick(location)
      }}
      whileHover={reduced ? undefined : { scale: 1.035 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={[
        'sheen relative inline-flex touch-manipulation items-center justify-center gap-3 rounded-full',
        'bg-gold font-semibold text-oxblood no-underline',
        'shadow-[0_10px_40px_-8px_rgba(231,167,84,0.55),inset_0_1px_0_rgba(255,255,255,0.45)]',
        'transition-[background-color,box-shadow] duration-300 hover:bg-[#f0b565]',
        'focus-visible:outline-offset-[5px]',
        size === 'lg' ? 'min-h-15 px-8 text-[1.0625rem] lg:min-h-16 lg:px-10 lg:text-lg' : 'min-h-13 px-6 text-base',
        className,
      ].join(' ')}
    >
      <WhatsAppLogo
        className={[
          'shrink-0 drop-shadow-[0_1px_1.5px_rgba(74,16,20,0.35)]',
          size === 'lg' ? 'size-7 lg:size-8' : 'size-6',
        ].join(' ')}
      />
      <span>Entrar no grupo VIP</span>
    </motion.a>
  )
}
