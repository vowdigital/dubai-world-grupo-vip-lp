import { useId } from 'react'
import { ISO_PILLARS, ISO_RIBBON, ISO_VIEWBOX } from './paths'

/** Linha central da fita do isotipo: guia a máscara que "desenha" o aroma. */
const RIBBON_GUIDE =
  'M 285 -20 C 170 330, 420 560, 640 720 C 900 910, 1010 1130, 950 1340 C 900 1500, 790 1600, 640 1640'

type Props = {
  className?: string
  /** Texto alternativo. Sem ele, o isotipo é decorativo. */
  title?: string
}

/**
 * Isotipo Dubai World: colunas (arquitetura) + fita dourada (aroma).
 * As partes têm data-attributes para a animação de abertura:
 * [data-iso="pillars"] sobe, [data-iso="ribbon-guide"] revela a fita.
 */
export function Isotype({ className, title }: Props) {
  const maskId = useId()

  return (
    <svg
      viewBox={ISO_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="-40" width="1036" height="1900">
          <path
            data-iso="ribbon-guide"
            d={RIBBON_GUIDE}
            fill="none"
            stroke="#fff"
            strokeWidth="460"
            pathLength={1}
            strokeDasharray="1 1"
          />
        </mask>
      </defs>
      <path data-iso="pillars" d={ISO_PILLARS} fillRule="evenodd" className="fill-bone" />
      <g mask={`url(#${maskId})`}>
        <path d={ISO_RIBBON} fillRule="evenodd" className="fill-gold" />
      </g>
    </svg>
  )
}
