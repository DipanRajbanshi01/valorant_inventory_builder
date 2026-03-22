import { motion } from 'framer-motion'

function themeShell(skin, selected, inShowcase, layout) {
  const base = [
    'relative flex h-full flex-col overflow-hidden text-left transition-shadow',
    layout === 'showcase' ? 'rounded-xl border' : 'rounded-md border',
    'border-white/10 bg-zinc-950/90',
  ]
  if (skin.cardTheme === 'champions') {
    base.push(
      'border-amber-400/60 bg-gradient-to-b from-amber-950/50 via-zinc-950 to-zinc-950',
      'shadow-[0_0_24px_rgba(251,191,36,0.2)]',
    )
  } else if (skin.cardTheme === 'vct') {
    base.push(
      'border-orange-500/50 bg-gradient-to-br from-orange-950/80 via-red-950/40 to-zinc-950',
      'shadow-[0_0_20px_rgba(249,115,22,0.18)]',
    )
  }
  if (selected) {
    base.push(
      layout === 'showcase'
        ? 'ring-2 ring-emerald-400/90 ring-offset-2 ring-offset-[#0f172a]'
        : 'ring-2 ring-emerald-400/90 ring-offset-2 ring-offset-[#0f172a]',
    )
  } else if (inShowcase) {
    base.push(
      layout === 'showcase'
        ? 'ring-1 ring-cyan-400/50 ring-offset-1 ring-offset-[#0f172a]'
        : 'ring-2 ring-cyan-400/70 ring-offset-1 ring-offset-[#0f172a]',
    )
  }
  return base.join(' ')
}

function VariantSwatch({ v, size = 'sm' }) {
  const isUrl = typeof v === 'string' && /^https?:\/\//i.test(v)
  const box =
    size === 'lg'
      ? 'h-7 w-7 rounded-md'
      : size === 'md'
        ? 'h-4 w-4 rounded-sm'
        : 'h-2.5 w-2.5 rounded-sm'
  if (isUrl) {
    return (
      <img
        src={v}
        alt=""
        className={`${box} border border-black/40 bg-zinc-800 object-cover shadow-sm`}
      />
    )
  }
  return (
    <span
      className={`${box} border border-black/40 shadow-sm`}
      style={{ backgroundColor: v }}
      title="Variant"
    />
  )
}

export function StoreSkinCard({
  skin,
  selected,
  inShowcase,
  favorite,
  onSelect,
  onToggleFavorite,
  onToggleShowcase,
  layout = 'compact',
}) {
  const variants = Array.isArray(skin.variants) ? skin.variants : []
  const price = typeof skin.price === 'number' ? skin.price : 0
  const showPrice = price > 0
  const isShowcase = layout === 'showcase'

  if (isShowcase) {
    return (
      <motion.button
        type="button"
        layout
        initial={false}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.99 }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        onClick={() => onSelect?.(skin.id)}
        className={[
          themeShell(skin, selected, inShowcase, 'showcase'),
          'w-full shadow-md shadow-black/30',
        ].join(' ')}
      >
        <div className="relative flex h-[7.25rem] w-full items-center justify-center bg-gradient-to-b from-zinc-900 to-zinc-950 sm:h-[7.75rem]">
          <div className="pointer-events-none absolute left-1.5 top-1.5 z-10 flex max-w-[65%] flex-wrap gap-0.5">
            {variants.slice(0, 4).map((v, i) => (
              <VariantSwatch key={`${skin.id}-v-${i}`} v={v} size="md" />
            ))}
          </div>

          <div className="pointer-events-auto absolute right-1 top-1 z-10 flex flex-col items-end gap-0.5">
            {showPrice ? (
              <span className="rounded bg-red-600 px-1 py-0.5 font-mono text-[8px] font-bold leading-none text-white">
                {price.toLocaleString()}
              </span>
            ) : null}
            <button
              type="button"
              title="Remove from showcase"
              onClick={(e) => {
                e.stopPropagation()
                onToggleShowcase?.(skin.id)
              }}
              className="flex h-6 w-6 items-center justify-center rounded border border-cyan-400/50 bg-cyan-500/20 text-[10px] font-bold text-cyan-100 backdrop-blur hover:bg-cyan-500/35"
            >
              ✓
            </button>
          </div>

          <img
            src={skin.image}
            alt=""
            draggable={false}
            className="max-h-full w-full object-contain object-center p-2 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
          />
        </div>

        <div className="border-t border-white/10 bg-slate-950/80 px-2 py-2 text-left">
          <p className="line-clamp-2 text-left text-[11px] font-bold leading-snug text-white sm:text-xs">
            {skin.name}
          </p>
          <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-500">
            {skin.weapon} · {skin.collection}
          </p>
          <div className="mt-1 flex items-center justify-between gap-1">
            <span className="truncate text-[9px] font-semibold uppercase tracking-wide text-amber-400/90">
              {skin.rarityLabel ?? skin.rarity}
            </span>
            <button
              type="button"
              title="Favorite"
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite?.(skin.id)
              }}
              className={[
                'shrink-0 text-sm leading-none',
                favorite ? 'text-rose-400' : 'text-slate-600 hover:text-rose-400/90',
              ].join(' ')}
              aria-label={favorite ? 'Unfavorite' : 'Favorite'}
            >
              {favorite ? '♥' : '♡'}
            </button>
          </div>
        </div>
      </motion.button>
    )
  }

  return (
    <motion.button
      type="button"
      layout
      initial={false}
      whileHover={{ y: -3, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      onClick={() => onSelect?.(skin.id)}
      className={themeShell(skin, selected, inShowcase, 'compact')}
    >
      <div className="relative aspect-[5/4] w-full shrink-0 overflow-hidden bg-black/40">
        <div className="pointer-events-none absolute left-1 top-1 z-10 flex max-w-[70%] flex-wrap gap-0.5">
          {variants.slice(0, 5).map((v, i) => (
            <VariantSwatch key={`${skin.id}-v-${i}`} v={v} size="sm" />
          ))}
        </div>

        <div className="pointer-events-auto absolute right-1 top-1 z-10 flex flex-col items-end gap-1">
          {showPrice ? (
            <span className="rounded bg-red-600 px-1 py-0.5 font-mono text-[9px] font-bold leading-none text-white shadow-sm">
              {price.toLocaleString()}
            </span>
          ) : null}
          <button
            type="button"
            title={inShowcase ? 'Remove from showcase' : 'Add to showcase'}
            onClick={(e) => {
              e.stopPropagation()
              onToggleShowcase?.(skin.id)
            }}
            className={[
              'flex h-6 w-6 items-center justify-center rounded border text-[11px] font-bold shadow-md backdrop-blur',
              inShowcase
                ? 'border-cyan-400/60 bg-cyan-500/25 text-cyan-100'
                : 'border-white/15 bg-black/50 text-slate-200 hover:border-cyan-400/40',
            ].join(' ')}
          >
            {inShowcase ? '✓' : '+'}
          </button>
        </div>

        <img
          src={skin.image}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

        <div className="pointer-events-auto absolute bottom-0 left-0 right-0 flex items-end justify-between gap-1 p-1.5">
          <p className="min-w-0 flex-1 truncate text-left text-[10px] font-semibold leading-tight text-white drop-shadow">
            {skin.name}
          </p>
          <button
            type="button"
            title="Favorite"
            onClick={(e) => {
              e.stopPropagation()
              onToggleFavorite?.(skin.id)
            }}
            className={[
              'shrink-0 rounded p-0.5 text-sm leading-none transition',
              favorite ? 'text-rose-400' : 'text-slate-500 hover:text-rose-300/90',
            ].join(' ')}
            aria-label={favorite ? 'Unfavorite' : 'Favorite'}
          >
            {favorite ? '♥' : '♡'}
          </button>
        </div>
      </div>
    </motion.button>
  )
}
