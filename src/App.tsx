import { Benefits } from './components/Benefits'
import { FinalCta } from './components/FinalCta'
import { Hero } from './components/Hero'
import { Products } from './components/Products'
import { SmokeCanvas } from './components/SmokeCanvas'
import { StickyCta } from './components/StickyCta'
import { isGroupLinkPending } from './config'
import { useAtmosphere } from './hooks/useAtmosphere'

export default function App() {
  useAtmosphere()

  return (
    <>
      <SmokeCanvas />
      <div className="relative overflow-x-clip">
        <Hero />
        <main>
          <Benefits />
          <Products />
        </main>
        <FinalCta />
      </div>
      <StickyCta />

      {import.meta.env.DEV && isGroupLinkPending && (
        <p className="fixed top-2 left-2 z-50 rounded bg-bone px-3 py-1.5 text-sm text-oxblood">
          Link do grupo pendente: defina VITE_GROUP_URL no .env
        </p>
      )}
    </>
  )
}
