import { AnimatePresence, motion } from 'framer-motion'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useInventory } from '../context/InventoryContext'
import { SortableStackedSkin } from './SortableStackedSkin'

function WeaponRow({ weapon }) {
  const {
    skinMap,
    weaponOrder,
    filteredIds,
    selectedSkinId,
    setSelectedSkinId,
    favorites,
    builderMode,
  } = useInventory()

  const ordered = weaponOrder[weapon] ?? []
  const visibleIds = ordered.filter((id) => filteredIds.has(id))
  const skinsVisible = visibleIds
    .map((id) => skinMap.get(id))
    .filter(Boolean)

  const stackOverlap = skinsVisible.length > 3

  return (
    <div className="glass-panel rounded-xl p-3">
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-white/10 pb-2">
        <h4 className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-300">
          {weapon}
        </h4>
        <span className="rounded-full bg-slate-950/60 px-2 py-0.5 text-[10px] text-slate-500">
          {skinsVisible.length} skins
        </span>
      </div>

      {skinsVisible.length === 0 ? (
        <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-white/10 text-center text-xs text-slate-500">
          No skins match filters
        </div>
      ) : (
        <SortableContext
          items={visibleIds}
          strategy={verticalListSortingStrategy}
        >
          <div
            className={[
              'relative flex min-h-[5rem] flex-col items-center',
              stackOverlap ? '-space-y-8 sm:-space-y-10' : 'gap-2',
            ].join(' ')}
          >
            {skinsVisible.map((skin, i) => (
              <SortableStackedSkin
                key={skin.id}
                skin={skin}
                weapon={weapon}
                selected={selectedSkinId === skin.id}
                favorite={favorites.has(skin.id)}
                stacked={stackOverlap}
                builderMode={builderMode}
                onSelect={setSelectedSkinId}
                zIndex={10 + i}
              />
            ))}
          </div>
        </SortableContext>
      )}
    </div>
  )
}

export function WeaponSection({ category }) {
  const { collapsedCategories, toggleCategory } = useInventory()
  const open = !collapsedCategories.has(category.id)

  return (
    <section className="mb-6">
      <button
        type="button"
        onClick={() => toggleCategory(category.id)}
        className="mb-3 flex w-full items-center justify-between rounded-lg border border-white/10 bg-slate-900/40 px-3 py-2 text-left backdrop-blur transition hover:border-emerald-500/30 hover:bg-slate-900/60"
      >
        <span className="text-sm font-bold uppercase tracking-widest text-slate-200">
          {category.title}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          className="text-slate-400"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
              {category.weapons.map((w) => (
                <WeaponRow key={w} weapon={w} />
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
