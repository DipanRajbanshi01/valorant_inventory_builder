import { motion } from 'framer-motion'
import { useInventory } from '../context/InventoryContext'

const TABS = [
  { id: 'inventory', label: 'Inventory' },
  { id: 'collections', label: 'Collections' },
  { id: 'bundles', label: 'Bundles' },
  { id: 'builder', label: 'Builder' },
]

const SPRAYS = [
  { label: 'Preround', color: 'from-amber-400 to-yellow-600' },
  { label: 'Midround', color: 'from-fuchsia-500 to-rose-600' },
  { label: 'Postround', color: 'from-cyan-400 to-sky-600' },
]

export function Sidebar() {
  const { activeTab, setActiveTab, setBuilderMode } = useInventory()

  return (
    <aside className="flex h-full flex-col border-r border-white/10 bg-slate-950/50 backdrop-blur-xl">
      <div className="border-b border-white/10 p-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-400/90">
          Collection
        </p>
        <h1 className="mt-1 font-black uppercase tracking-tight text-slate-100">
          Skin Ops
        </h1>
      </div>

      <div className="p-4">
        <div className="glass-panel overflow-hidden rounded-xl">
          <div className="relative aspect-[3/4] bg-gradient-to-br from-slate-800 via-slate-900 to-emerald-950/80">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.25),transparent_50%)]" />
            <motion.div
              className="absolute bottom-3 left-3 right-3 rounded-lg border border-white/10 bg-black/40 px-2 py-2 text-left backdrop-blur"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-[10px] uppercase tracking-widest text-slate-400">
                Agent banner
              </p>
              <p className="text-sm font-semibold text-white">Omen // Void</p>
            </motion.div>
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 p-2">
            <div className="h-9 w-9 rounded-full border-2 border-emerald-500/50 bg-slate-800 ring-2 ring-emerald-400/30" />
            <div>
              <p className="text-xs font-semibold text-slate-200">PlayerOne</p>
              <p className="text-[10px] text-slate-500">Lvl 247 · PHP</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          Sprays
        </p>
        <div className="grid gap-2">
          {SPRAYS.map((s) => (
            <div
              key={s.label}
              className="glass-panel flex items-center justify-between rounded-lg px-2 py-2"
            >
              <span className="text-[10px] font-medium uppercase text-slate-400">
                {s.label}
              </span>
              <div
                className={`h-7 w-14 rounded bg-gradient-to-r ${s.color} opacity-90 shadow-[0_0_12px_rgba(255,255,255,0.15)]`}
              />
            </div>
          ))}
        </div>
      </div>

      <nav className="mt-auto flex flex-col gap-1 border-t border-white/10 p-3">
        {TABS.map((t) => {
          const on = activeTab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setActiveTab(t.id)
                if (t.id === 'builder') setBuilderMode(true)
              }}
              className={[
                'relative rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition',
                on
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200',
              ].join(' ')}
            >
              {on ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg border border-emerald-500/40 bg-emerald-500/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10">{t.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}
