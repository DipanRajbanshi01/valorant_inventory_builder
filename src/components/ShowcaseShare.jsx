import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { useInventory } from '../context/InventoryContext'
import { buildShowcaseUrl } from '../utils/showcaseUrl'

export function ShowcaseShare() {
  const {
    showcaseIds,
    showcaseSkins,
    skinMap,
    removeFromShowcase,
    moveShowcase,
    clearShowcase,
  } = useInventory()

  const [copied, setCopied] = useState(false)

  const copyLink = useCallback(async () => {
    const validIds = showcaseIds.filter((id) => skinMap.has(id))
    const url = buildShowcaseUrl(validIds)
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [showcaseIds, skinMap])

  return (
    <div className="glass-panel mt-4 rounded-xl p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500">
            My showcase
          </p>
          <p className="text-sm font-semibold text-slate-200">
            {showcaseIds.length} skin{showcaseIds.length === 1 ? '' : 's'} to share
          </p>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={copyLink}
          disabled={showcaseIds.length === 0}
          className="rounded-lg bg-cyan-500/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-cyan-200 ring-1 ring-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-35"
        >
          {copied ? 'Copied' : 'Copy link'}
        </motion.button>
      </div>

      <p className="mb-3 text-[11px] leading-relaxed text-slate-500">
        Pick skins in <span className="text-slate-400">Store grid</span> with the{' '}
        <span className="font-mono text-cyan-300/90">+</span> button, then share this link so
        friends see your lineup (Prime Classic, Reaver Vandal, etc.).
      </p>

      {showcaseSkins.length === 0 ? (
        <p className="rounded-lg border border-dashed border-white/10 py-6 text-center text-xs text-slate-500">
          No skins in showcase yet.
        </p>
      ) : (
        <ul className="max-h-52 space-y-2 overflow-y-auto pr-1">
          {showcaseSkins.map((skin, index) => (
            <li
              key={skin.id}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/25 p-1.5"
            >
              <img
                src={skin.image}
                alt=""
                className="h-16 w-28 shrink-0 rounded-md border border-white/10 bg-zinc-950 object-contain p-1"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-white">{skin.name}</p>
                <p className="truncate text-[10px] text-slate-500">{skin.weapon}</p>
              </div>
              <div className="flex shrink-0 flex-col gap-0.5">
                <button
                  type="button"
                  className="rounded bg-white/5 px-1.5 text-[10px] text-slate-400 hover:bg-white/10"
                  onClick={() => moveShowcase(index, -1)}
                  disabled={index === 0}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="rounded bg-white/5 px-1.5 text-[10px] text-slate-400 hover:bg-white/10"
                  onClick={() => moveShowcase(index, 1)}
                  disabled={index === showcaseSkins.length - 1}
                >
                  ↓
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromShowcase(skin.id)}
                className="shrink-0 px-1 text-xs text-rose-400 hover:text-rose-300"
                title="Remove"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {showcaseIds.length > 0 ? (
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={clearShowcase}
          className="mt-3 w-full rounded-lg border border-white/10 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-400 hover:border-rose-500/30 hover:text-rose-300"
        >
          Clear showcase
        </motion.button>
      ) : null}
    </div>
  )
}
