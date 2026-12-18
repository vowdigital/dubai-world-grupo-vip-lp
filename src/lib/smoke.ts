/**
 * Estado da atmosfera de fumaça, compartilhado entre o canvas WebGL (que lê a cada quadro)
 * e as animações de scroll do GSAP (que escrevem). Fica fora do React de propósito:
 * muda a cada quadro e não deve causar re-render.
 */
export const smoke = {
  /** Deslocamento vertical da fumaça, em "telas roladas". */
  scroll: 0,
  /** Densidade/brilho da fumaça (0 a 1). */
  intensity: 1,
  /** 0 = carmim frio, 1 = âmbar dourado. */
  warmth: 0.85,
  /** Brasa central que acende na chamada final (0 a 1). */
  gather: 0,
}

export type SmokeState = typeof smoke
