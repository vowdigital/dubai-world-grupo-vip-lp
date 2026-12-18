import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useRef, useState } from 'react'
import { DECANTS, formatPrice, KITS, type Product } from '../data/products'
import { DecantFilm } from './DecantFilm'

const TABS = [
  { key: 'decants', label: 'Decants', items: DECANTS },
  { key: 'kits', label: 'Kits', items: KITS },
] as const

type TabKey = (typeof TABS)[number]['key']

function ProductCard({ product, index }: { product: Product; index: number }) {
  const reduced = useReducedMotion()

  return (
    <motion.li
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: index * 0.045, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col"
    >
      {/* Nicho em arco, cor de areia: o branco da foto se funde ao fundo (multiply). */}
      <div className="arch relative flex aspect-[4/5] items-end justify-center overflow-hidden bg-bone">
        <img
          src={product.image}
          alt=""
          width={800}
          height={800}
          loading="lazy"
          decoding="async"
          className="w-[92%] mix-blend-multiply"
        />
        {product.isNew && (
          <span className="absolute bottom-3 left-3 rounded-full bg-oxblood px-3 py-1 text-[0.8125rem] font-medium text-bone">
            Lançamento
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[1.0625rem] leading-snug text-bone">{product.name}</h3>
      <p className="mt-1 text-[0.9375rem] text-bone/75">{product.detail}</p>
      {product.priceFrom !== null && (
        <p className="mt-1.5 text-[0.9375rem] text-gold">
          a partir de <span className="font-semibold tabular-nums">{formatPrice(product.priceFrom)}</span>
        </p>
      )}
    </motion.li>
  )
}

export function Products() {
  const [active, setActive] = useState<TabKey>('decants')
  const baseId = useId()
  const tabRefs = useRef<Record<TabKey, HTMLButtonElement | null>>({ decants: null, kits: null })
  const current = TABS.find((t) => t.key === active) ?? TABS[0]

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next: TabKey = active === 'decants' ? 'kits' : 'decants'
    setActive(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="produtos" aria-labelledby="produtos-titulo" className="relative py-20 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20">
        <DecantFilm />
        <div className="text-center lg:text-left">
          <h2 id="produtos-titulo" className="text-[clamp(1.625rem,6.4vw,2.75rem)]">
            Do frasco original para o seu decant
          </h2>
          <p className="mx-auto mt-5 max-w-md text-[1.0625rem] text-bone/85 lg:mx-0 lg:text-lg">
            Decant é uma fração do perfume original em um frasco menor. Você prova a fragrância antes de
            investir no frasco cheio.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl lg:mt-24 lg:px-6">
        <div className="flex justify-center px-6 lg:justify-start lg:px-0">
          <div
            role="tablist"
            aria-label="Produtos em destaque"
            onKeyDown={onKeyDown}
            className="inline-flex rounded-full bg-noite/70 p-1.5 ring-1 ring-bone/15 backdrop-blur-sm"
          >
            {TABS.map((tab) => {
              const selected = tab.key === active
              return (
                <button
                  key={tab.key}
                  ref={(el) => {
                    tabRefs.current[tab.key] = el
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${tab.key}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.key)}
                  className={[
                    'relative min-h-12 min-w-28 cursor-pointer touch-manipulation rounded-full px-6 text-base font-medium',
                    'transition-colors duration-300',
                    selected ? 'text-oxblood' : 'text-bone/80 hover:text-bone',
                  ].join(' ')}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${baseId}-pill`}
                      className="absolute inset-0 rounded-full bg-bone"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id={`${baseId}-panel`}
          aria-labelledby={`${baseId}-tab-${active}`}
          className="mt-8 lg:mt-10"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={current.key}
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              className="shelf m-0 list-none"
            >
              {current.items.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
