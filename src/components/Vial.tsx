import { MARK_LEVELS } from '../data/vial'
import { ISO_PILLARS, ISO_RIBBON, ISO_VIEWBOX } from './brand/paths'

/**
 * O decant da Dubai World (borrifador dourado, vidro, rótulo com o isotipo).
 * [data-vial="liquid"] é escalado no eixo Y pelo scroll: o frasco enche
 * conforme as vantagens passam. [data-vial="mark"] são as três marcas de nível.
 */
export function Vial({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 300" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="vial-cap" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#a8732c" />
          <stop offset="0.3" stopColor="#f6cf8e" />
          <stop offset="0.55" stopColor="#e7a754" />
          <stop offset="1" stopColor="#9a6624" />
        </linearGradient>
        <linearGradient id="vial-liquid" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f3c079" />
          <stop offset="1" stopColor="#c98a3a" />
        </linearGradient>
        <clipPath id="vial-glass">
          <rect x="15.5" y="83.5" width="49" height="207" rx="12.5" />
        </clipPath>
      </defs>

      {/* borrifador */}
      <rect x="27" y="2" width="26" height="50" rx="3.5" fill="url(#vial-cap)" />
      <rect x="23" y="52" width="34" height="16" rx="2.5" fill="url(#vial-cap)" />
      <rect x="29" y="68" width="22" height="14" fill="#ebdfcf" fillOpacity="0.14" />

      {/* vidro */}
      <rect x="14" y="82" width="52" height="210" rx="14" fill="#ebdfcf" fillOpacity="0.07" />
      <g clipPath="url(#vial-glass)">
        <rect
          data-vial="liquid"
          x="14"
          y="92"
          width="52"
          height="200"
          fill="url(#vial-liquid)"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
        />
      </g>
      <rect
        x="14"
        y="82"
        width="52"
        height="210"
        rx="14"
        fill="none"
        stroke="#ebdfcf"
        strokeOpacity="0.55"
        strokeWidth="1.25"
      />

      {/* rótulo */}
      <rect x="14.6" y="158" width="50.8" height="78" fill="#140000" />
      <svg x="31" y="168" width="18" height="31.6" viewBox={ISO_VIEWBOX}>
        <path d={ISO_PILLARS} fill="#ebdfcf" />
        <path d={ISO_RIBBON} fill="#e7a754" />
      </svg>
      <rect x="27" y="208" width="26" height="1" fill="#ebdfcf" fillOpacity="0.5" />
      <rect x="31" y="214" width="18" height="1" fill="#ebdfcf" fillOpacity="0.35" />

      {/* reflexo */}
      <rect x="20" y="92" width="2.5" height="190" rx="1.25" fill="#fff" fillOpacity="0.22" />

      {/* marcas de nível, na ordem em que o líquido as alcança (de baixo para cima) */}
      <g stroke="#ebdfcf" strokeWidth="1.5" strokeLinecap="round">
        {MARK_LEVELS.map((level) => (
          <line key={level} data-vial="mark" x1="70" x2="78" y1={292 - level * 200} y2={292 - level * 200} />
        ))}
      </g>
    </svg>
  )
}
