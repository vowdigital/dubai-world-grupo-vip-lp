import amazonica from '../assets/produtos/amazonica.webp'
import belgravia from '../assets/produtos/belgravia.webp'
import kitAmberQueens from '../assets/produtos/kit-amber-queens.webp'
import kitModernGentleman from '../assets/produtos/kit-modern-gentleman.webp'
import kitModernMuse from '../assets/produtos/kit-modern-muse.webp'
import kitOrientalQueen from '../assets/produtos/kit-oriental-queen.webp'
import kitSignatureMen from '../assets/produtos/kit-signature-men.webp'
import overdose from '../assets/produtos/overdose.webp'
import sceptre from '../assets/produtos/sceptre.webp'
import supremacy from '../assets/produtos/supremacy.webp'
import thriller from '../assets/produtos/thriller.webp'

export type Product = {
  id: string
  name: string
  /** Casa perfumista (decants) ou composição (kits). */
  detail: string
  /** Menor preço da vitrine em dubaiworld.com.br. `null` esconde o preço. */
  priceFrom: number | null
  image: string
  isNew?: boolean
}

/*
  Nomes, fotos e preços conferidos em www.dubaiworld.com.br em 18/12/2026.
  Os preços mudam na loja: revise antes de cada campanha ou use `priceFrom: null`.
*/
export const DECANTS: Product[] = [
  { id: 'belgravia', name: 'Belgravia', detail: 'Maison Asrar', priceFrom: 14.9, image: belgravia, isNew: true },
  { id: 'amazonica', name: 'Amazonica', detail: 'Rayhaan', priceFrom: 14.9, image: amazonica, isNew: true },
  { id: 'overdose', name: 'Overdose', detail: 'Bidaya', priceFrom: 14.9, image: overdose, isNew: true },
  { id: 'thriller', name: 'III Thriller', detail: 'Maison Asrar', priceFrom: 16.9, image: thriller },
  { id: 'supremacy', name: "Supremacy Collector's Edition", detail: 'Afnan', priceFrom: 18.9, image: supremacy },
  { id: 'sceptre', name: 'Sceptre Malachite', detail: 'Maison Alhambra', priceFrom: 12.9, image: sceptre },
]

export const KITS: Product[] = [
  { id: 'amber-queens', name: 'Kit Amber Queens', detail: '3 decants femininos', priceFrom: 32.9, image: kitAmberQueens },
  { id: 'modern-muse', name: 'Kit Modern Muse', detail: '3 decants femininos', priceFrom: 32.9, image: kitModernMuse },
  { id: 'signature-men', name: 'Kit Signature Men', detail: '3 decants', priceFrom: 32.9, image: kitSignatureMen },
  { id: 'modern-gentleman', name: 'Kit Modern Gentleman', detail: '3 decants', priceFrom: 32.9, image: kitModernGentleman },
  { id: 'oriental-queen', name: 'Kit Oriental Queen Collection', detail: '3 decants', priceFrom: 52.9, image: kitOrientalQueen },
]

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatPrice = (value: number) => brl.format(value)
