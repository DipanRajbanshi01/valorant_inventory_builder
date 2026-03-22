import { useDroppable } from '@dnd-kit/core'
import { motion } from 'framer-motion'
import { useInventory } from '../context/InventoryContext'
import { slotHintForWeapon } from '../utils/slotHints'

const SLOTS = [
  { key: 'primary', label: 'Primary', desc: 'Rifles, SMGs, shotguns, LMGs, snipers' },
  { key: 'secondary', label: 'Secondary', desc: 'Sidearms' },
  { key: 'melee', label: 'Melee', desc: 'Knives & axes' },
]

function LoadoutSlot({ slotKey, label, desc }) {
  const {
    skinMap,
    loadout,
    clearLoadoutSlot,
    builderMode,
  } = useInventory()

  const id = `loadout-${slotKey}`
  const { setNodeRef, isOver } = useDroppable({
    id,
    disabled: !builderMode,
    data: { type: 'loadout-slot', slot: slotKey },
  })

  const skinId = loadout[slotKey]
  const skin = skinId ? skinMap.get(skinId) : null
  const mismatch =
    skin &&
    slotHintForWeapon(skin.weapon) !== slotKey

  return (
    <div
      ref={setNodeRef}
      className={[
        'relative rounded-xl border-2 border-dashed p-3 transition-colors',
        builderMode ? 'border-white/20 bg-slate-950/40' : 'border-white/10 bg-slate-950/25',
        isOver && builderMode ? 'border-emerald-400/70 bg-emerald-500/10' : '',
      ].join(' ')}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-300">
            {label}
          </p>
          <p className="text-[10px] text-slate-500">{desc}</p>
        </div>
        {skin ? (
          <button
            type="button"
            onClick={() => clearLoadoutSlot(slotKey)}
            className="text-[10px] uppercase text-rose-400 hover:text-rose-300"
          >
            Clear
          </button>
        ) : null}
      </div>

      {skin ? (
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="overflow-hidden rounded-lg border border-white/10 bg-slate-900/60"
        >
          <img
            src={skin.image}
            alt=""
            className="aspect-video w-full object-cover"
          />
          <div className="px-2 py-1.5">
            <p className="truncate text-xs font-semibold text-white">{skin.name}</p>
            <p className="truncate text-[10px] text-slate-500">{skin.weapon}</p>
            {mismatch ? (
              <p className="mt-1 text-[10px] text-amber-400/90">
                Off-meta for this slot — still allowed.
              </p>
            ) : null}
          </div>
        </motion.div>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-lg border border-white/5 bg-slate-950/50 text-center text-[11px] text-slate-500">
          {builderMode ? 'Drop a skin here' : 'Enable builder mode to drag skins'}
        </div>
      )}
    </div>
  )
}

export function LoadoutBuilder() {
  const { loadout, saveLoadout, skinMap, savedLoadouts } = useInventory()

  const previewIds = [loadout.primary, loadout.secondary, loadout.melee].filter(
    Boolean,
  )

  return (
    <div className="glass-panel mt-4 rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
            Loadout
          </p>
          <p className="text-sm font-semibold text-slate-200">Primary · Secondary · Melee</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={saveLoadout}
            disabled={previewIds.length === 0}
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save
          </motion.button>
          <span className="text-[10px] text-slate-500">
            Saved presets: {savedLoadouts.length}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {SLOTS.map((s) => (
          <LoadoutSlot key={s.key} slotKey={s.key} label={s.label} desc={s.desc} />
        ))}
      </div>

      {previewIds.length > 0 ? (
        <div className="mt-4 rounded-lg border border-white/10 bg-black/30 p-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
            Preview strip
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {previewIds.map((id) => {
              const sk = skinMap.get(id)
              if (!sk) return null
              return (
                <img
                  key={id}
                  src={sk.image}
                  alt=""
                  className="h-14 w-24 shrink-0 rounded-md object-cover ring-1 ring-white/10"
                />
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
