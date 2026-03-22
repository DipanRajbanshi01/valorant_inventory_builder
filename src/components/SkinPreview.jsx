import { motion, AnimatePresence } from 'framer-motion'
import { useInventory } from '../context/InventoryContext'
import { slotHintForWeapon } from '../utils/slotHints'

export function SkinPreview() {
  const {
    skinMap,
    selectedSkinId,
    equippedSkinId,
    setEquippedSkinId,
    favorites,
    toggleFavorite,
    showcaseIds,
    toggleShowcasePick,
  } = useInventory()

  const skin = selectedSkinId ? skinMap.get(selectedSkinId) : null
  const hint = skin ? slotHintForWeapon(skin.weapon) : null
  const inShow = skin ? showcaseIds.includes(skin.id) : false

  return (
    <div className="glass-panel rounded-xl p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
        Selected
      </p>

      <AnimatePresence mode="wait">
        {skin ? (
          <motion.div
            key={skin.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-3"
          >
            <motion.div
              layoutId={`preview-${skin.id}`}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-slate-950/60"
            >
              <motion.div
                className="absolute inset-0 rounded-lg ring-2 ring-emerald-400/50"
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(34,197,94,0)',
                    '0 0 28px 2px rgba(34,197,94,0.35)',
                    '0 0 0 0 rgba(34,197,94,0)',
                  ],
                }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <img
                src={skin.image}
                alt=""
                className="aspect-video w-full object-cover"
              />
            </motion.div>

            <h2 className="mt-3 text-lg font-bold text-white">{skin.name}</h2>
            <p className="text-sm text-slate-400">{skin.collection}</p>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium uppercase text-slate-300">
                {skin.weapon}
              </span>
              <span className="rounded bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium uppercase text-amber-300/90">
                {skin.rarityLabel ?? skin.rarity}
              </span>
              {hint ? (
                <span className="text-[10px] uppercase tracking-wide text-slate-500">
                  Suggested: {hint}
                </span>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  setEquippedSkinId(equippedSkinId === skin.id ? null : skin.id)
                }
                className={[
                  'flex-1 rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wide',
                  equippedSkinId === skin.id
                    ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(34,197,94,0.45)]'
                    : 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20',
                ].join(' ')}
              >
                {equippedSkinId === skin.id ? 'Equipped' : 'Equip'}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleShowcasePick(skin.id)}
                className={[
                  'flex-1 rounded-lg border px-3 py-2 text-sm font-bold uppercase tracking-wide',
                  inShow
                    ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-100'
                    : 'border-white/10 bg-slate-900/60 text-slate-200 hover:border-cyan-500/35',
                ].join(' ')}
              >
                {inShow ? 'In showcase' : 'Add to showcase'}
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleFavorite(skin.id)}
                className={[
                  'w-full rounded-lg border px-3 py-2 text-sm font-semibold sm:w-auto',
                  favorites.has(skin.id)
                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-200'
                    : 'border-white/10 bg-slate-900/60 text-slate-300 hover:border-amber-500/30',
                ].join(' ')}
              >
                {favorites.has(skin.id) ? 'Favorited' : 'Favorite'}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <p className="mt-6 text-center text-sm text-slate-500">
            Select a skin from the grid
          </p>
        )}
      </AnimatePresence>
    </div>
  )
}
