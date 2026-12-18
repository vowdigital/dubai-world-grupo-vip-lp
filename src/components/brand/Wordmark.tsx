import { WORD_PATH, WORD_VIEWBOX } from './paths'

type Props = {
  className?: string
  /** Texto alternativo. Sem ele, o logotipo é decorativo. */
  title?: string
}

/** Logotipo "Dubai World" (traçado do arquivo oficial). */
export function Wordmark({ className, title }: Props) {
  return (
    <svg
      viewBox={WORD_VIEWBOX}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <path d={WORD_PATH} fill="currentColor" fillRule="evenodd" />
    </svg>
  )
}
