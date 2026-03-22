import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useInventory } from '../context/InventoryContext'
import { RARITY_FILTER_OPTIONS } from '../data/skins'
import { WeaponSection } from '../components/WeaponSection'
import { StoreSkinCard } from '../components/StoreSkinCard'

const MAIN_VIEWS = [
  { id: 'armory', label: 'Armory stacks' },
  { id: 'store', label: 'Store grid' },
  { id: 'showcase', label: 'My showcase' },
]

export function Inventory() {
  const [mainView, setMainView] = useState('store')
  const {
    CATEGORIES,
    activeTab,
    builderMode,
    setBuilderMode,
    search,
    setSearch,
    rarityFilter,
    setRarityFilter,
    weaponFilter,
    setWeaponFilter,
    sortByCollection,
    setSortByCollection,
    favoritesOnly,
    setFavoritesOnly,
    skins,
    skinsStatus,
    skinsError,
    refetchSkins,
    filteredSkins,
    showcaseSkins,
    showcaseIds,
    setSelectedSkinId,
    selectedSkinId,
    toggleFavorite,
    toggleShowcasePick,
    favorites,
  } = useInventory()

  const showcaseSet = useMemo(() => new Set(showcaseIds), [showcaseIds])

  const weapons = useMemo(() => {
    const u = [...new Set(skins.map((s) => s.weapon))]
    u.sort((a, b) => a.localeCompare(b))
    return u
  }, [skins])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <header className="shrink-0 border-b border-white/10 bg-slate-950/40 px-4 py-3 backdrop-blur-md">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-400/80">
              {activeTab === 'builder'
                ? 'Builder'
                : mainView === 'store'
                  ? 'Store'
                  : mainView === 'showcase'
                    ? 'Showcase'
                    : 'Armory'}
            </p>
            <h2 className="text-lg font-black uppercase tracking-wide text-white">
              {activeTab === 'collections'
                ? 'Collections'
                : activeTab === 'bundles'
                  ? 'Bundles'
                  : mainView === 'showcase'
                    ? 'Your curated lineup'
                    : mainView === 'store'
                      ? 'Pick skins like the in-game grid'
                      : 'Weapon inventory'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeTab === 'inventory' ? (
              <div className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-black/30 p-1">
                {MAIN_VIEWS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setMainView(v.id)}
                    className={[
                      'rounded-md px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide',
                      mainView === v.id
                        ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-500/40'
                        : 'text-slate-400 hover:text-slate-200',
                    ].join(' ')}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            ) : null}
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setBuilderMode((v) => !v)}
              className={[
                'rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wide',
                builderMode
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_24px_rgba(34,197,94,0.35)]'
                  : 'border border-white/15 bg-slate-900/60 text-slate-200 hover:border-emerald-500/40',
              ].join(' ')}
            >
              Builder mode
            </motion.button>
          </div>
        </div>

        {activeTab === 'collections' || activeTab === 'bundles' ? (
          <p className="mt-3 text-sm text-slate-400">
            Placeholder — wire your collections and bundle APIs here. Inventory grid stays
            available on the Inventory tab.
          </p>
        ) : mainView === 'showcase' ? (
          <p className="mt-3 text-xs text-slate-500">
            Dense gallery so your whole lineup fits on one screen. Names and weapons stay readable.
            Reorder in <span className="text-slate-400">My showcase</span> ·{' '}
            <span className="text-cyan-400/90">Copy link</span> to share.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {skinsStatus === 'error' ? (
              <div className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-sm text-amber-100">
                <span>
                  {skinsError} — showing a tiny offline set. Check your network or try again.
                </span>
                <button
                  type="button"
                  onClick={() => refetchSkins()}
                  className="rounded-md bg-amber-400/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-200 ring-1 ring-amber-400/40 hover:bg-amber-400/30"
                >
                  Retry
                </button>
              </div>
            ) : null}
            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skins, collections…"
              className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500/50 focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
            />
            <select
              value={rarityFilter}
              onChange={(e) => setRarityFilter(e.target.value)}
              className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
            >
              {RARITY_FILTER_OPTIONS.map((r) => (
                <option key={r} value={r === 'all' ? 'all' : r}>
                  {r === 'all' ? 'All price tiers' : r}
                </option>
              ))}
            </select>
            <select
              value={weaponFilter}
              onChange={(e) => setWeaponFilter(e.target.value)}
              className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-white focus:border-emerald-500/50 focus:outline-none"
            >
              <option value="all">All weapons</option>
              {weapons.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={sortByCollection}
                onChange={(e) => setSortByCollection(e.target.checked)}
                className="accent-emerald-500"
              />
              Sort by collection
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-slate-900/70 px-3 py-2 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={favoritesOnly}
                onChange={(e) => setFavoritesOnly(e.target.checked)}
                className="accent-amber-400"
              />
              Favorites only
            </label>
            </div>
          </div>
        )}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4">
        {activeTab === 'collections' || activeTab === 'bundles' ? (
          <div className="glass-panel mx-auto max-w-lg rounded-xl p-8 text-center">
            <p className="text-slate-300">
              This tab is a stub. The full skin grid lives under{' '}
              <span className="text-emerald-400">Inventory</span> and{' '}
              <span className="text-emerald-400">Builder</span>.
            </p>
          </div>
        ) : skinsStatus === 'loading' && skins.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div
              className="h-11 w-11 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"
              aria-hidden
            />
            <p className="mt-5 max-w-sm text-sm text-slate-400">
              Loading every weapon skin from{' '}
              <a
                className="text-emerald-400 underline-offset-2 hover:underline"
                href="https://valorant-api.com/"
                target="_blank"
                rel="noreferrer"
              >
                valorant-api.com
              </a>{' '}
              (Riot CDN images). First load may take a few seconds.
            </p>
          </div>
        ) : mainView === 'armory' ? (
          CATEGORIES.map((cat) => (
            <WeaponSection key={cat.id} category={cat} />
          ))
        ) : mainView === 'store' ? (
          filteredSkins.length === 0 ? (
            <div className="glass-panel mx-auto max-w-md rounded-xl p-10 text-center text-sm text-slate-400">
              No skins match your filters. Clear search or set rarity to &quot;All&quot;.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-8 2xl:grid-cols-10">
              {filteredSkins.map((skin) => (
                <StoreSkinCard
                  key={skin.id}
                  skin={skin}
                  selected={selectedSkinId === skin.id}
                  inShowcase={showcaseSet.has(skin.id)}
                  favorite={favorites.has(skin.id)}
                  onSelect={setSelectedSkinId}
                  onToggleFavorite={toggleFavorite}
                  onToggleShowcase={toggleShowcasePick}
                />
              ))}
            </div>
          )
        ) : (
          <div>
            {showcaseSkins.length === 0 ? (
              <div className="glass-panel mx-auto max-w-md rounded-xl p-10 text-center">
                <p className="text-slate-300">
                  Your showcase is empty. Open{' '}
                  <span className="text-cyan-300">Store grid</span> and tap{' '}
                  <span className="font-mono text-cyan-200">+</span> on the skins you own (e.g.
                  Forsaken Operator, Prime Classic, Reaver Vandal, Mystbloom Vandal).
                </p>
              </div>
            ) : (
              <div className="mx-auto grid w-full gap-2 sm:gap-3 [grid-template-columns:repeat(auto-fill,minmax(10rem,1fr))]">
                {showcaseSkins.map((skin) => (
                  <StoreSkinCard
                    key={skin.id}
                    layout="showcase"
                    skin={skin}
                    selected={selectedSkinId === skin.id}
                    inShowcase
                    favorite={favorites.has(skin.id)}
                    onSelect={setSelectedSkinId}
                    onToggleFavorite={toggleFavorite}
                    onToggleShowcase={toggleShowcasePick}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
