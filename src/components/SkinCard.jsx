import { motion } from 'framer-motion'

const RARITY_RING = {
  Common: 'ring-slate-500/60 rarity-glow-common',
  Rare: 'ring-blue-500/70 rarity-glow-rare',
  Epic: 'ring-purple-500/70 rarity-glow-epic',
  Legendary: 'ring-amber-400/80 rarity-glow-legendary',
}

const RARITY_TEXT = {
  Common: 'text-slate-400',
  Rare: 'text-blue-300',
  Epic: 'text-purple-300',
  Legendary: 'text-amber-300',
}

export function SkinCard({
  skin,
  selected,
  favorite,
  stacked,
  builderMode,
  onSelect,
  style,
  className = '',
  dragAttributes,
  dragListeners,
  isDragging,
}) {
  const ring = RARITY_RING[skin.rarity] ?? RARITY_RING.Common
  const tint = RARITY_TEXT[skin.rarity] ?? RARITY_TEXT.Common

  return (
    <motion.button
      type="button"
      layout
      initial={false}
      animate={{
        scale: selected ? 1.03 : 1,
        filter: isDragging ? 'brightness(1.15)' : 'brightness(1)',
      }}
      whileHover={{ scale: builderMode ? 1.02 : 1.04, y: stacked ? -2 : -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      onClick={() => onSelect?.(skin.id)}
      style={style}
      className={[
        'group relative flex flex-col overflow-hidden rounded-lg text-left ring-2 transition-shadow',
        stacked ? 'w-[min(100%,9.5rem)]' : 'w-full max-w-[11rem]',
        ring,
        selected
          ? 'shadow-[0_0_32px_rgba(34,197,94,0.35)] ring-[#22c55e]/80'
          : 'hover:shadow-lg',
        isDragging ? 'z-50 opacity-95' : 'z-auto',
        className,
      ].join(' ')}
      {...dragAttributes}
      {...dragListeners}
    >
      <div
        className={[
          'relative aspect-[16/10] w-full overflow-hidden bg-slate-950/80',
          stacked ? 'min-h-[4.25rem]' : 'min-h-[5.5rem]',
        ].join(' ')}
      >
        <img
          src={skin.image}
          alt=""
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
        {favorite ? (
          <span className="absolute right-1 top-1 rounded bg-black/50 px-1 text-[10px] text-amber-300">
            ★
          </span>
        ) : null}
      </div>
      <div
        className={[
          'glass-panel border-t-0 px-2 py-1.5',
          stacked ? 'py-1' : '',
        ].join(' ')}
      >
        <p
          className={[
            'truncate font-semibold text-slate-100',
            stacked ? 'text-[10px] leading-tight' : 'text-xs',
          ].join(' ')}
        >
          {skin.name}
        </p>
        <p
          className={[
            'truncate text-slate-500',
            stacked ? 'text-[9px]' : 'text-[10px]',
          ].join(' ')}
        >
          {skin.collection}
        </p>
        <p className={`text-[9px] font-medium uppercase ${tint}`}>
          {skin.rarityLabel ?? skin.rarity}
        </p>
      </div>
    </motion.button>
  )
}
