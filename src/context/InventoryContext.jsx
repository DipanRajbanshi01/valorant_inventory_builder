/* eslint-disable react-refresh/only-export-components -- context + hook module */
/* eslint-disable react-hooks/set-state-in-effect -- fetch + hash/localStorage hydration on mount */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  CATEGORIES,
  FALLBACK_SKINS,
} from '../data/skins'
import { parseShowcaseHash } from '../utils/showcaseUrl'
import {
  fetchValorantSkins,
  buildWeaponOrderFromSkins,
} from '../services/fetchValorantSkins'

const InventoryContext = createContext(null)

const SHOWCASE_STORAGE = 'valorant-skin-showcase'

function readStoredShowcaseIds() {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(SHOWCASE_STORAGE)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore */
  }
  return []
}

export function InventoryProvider({ children }) {
  const [skins, setSkins] = useState([])
  const [skinsStatus, setSkinsStatus] = useState('loading')
  const [skinsError, setSkinsError] = useState(null)

  const skinMap = useMemo(() => {
    const m = new Map()
    for (const s of skins) m.set(s.id, s)
    return m
  }, [skins])

  const [activeTab, setActiveTab] = useState('inventory')
  const [selectedSkinId, setSelectedSkinId] = useState(null)
  const [equippedSkinId, setEquippedSkinId] = useState(null)
  const [favorites, setFavorites] = useState(() => new Set())
  const [collapsedCategories, setCollapsedCategories] = useState(() => new Set())
  const [builderMode, setBuilderMode] = useState(false)
  const [search, setSearch] = useState('')
  const [rarityFilter, setRarityFilter] = useState('all')
  const [weaponFilter, setWeaponFilter] = useState('all')
  const [sortByCollection, setSortByCollection] = useState(false)
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [weaponOrder, setWeaponOrder] = useState({})
  const [loadout, setLoadout] = useState({
    primary: null,
    secondary: null,
    melee: null,
  })
  const [savedLoadouts, setSavedLoadouts] = useState([])
  const [showcaseIds, setShowcaseIds] = useState([])

  const loadSkins = useCallback(() => {
    setSkinsStatus('loading')
    setSkinsError(null)
    fetchValorantSkins()
      .then((list) => {
        setSkins(list)
        setWeaponOrder(buildWeaponOrderFromSkins(list))
        setSkinsStatus('ready')
      })
      .catch((e) => {
        const fb = FALLBACK_SKINS
        setSkins(fb)
        setWeaponOrder(buildWeaponOrderFromSkins(fb))
        setSkinsStatus('error')
        setSkinsError(e?.message ?? 'Could not load skins')
      })
  }, [])

  useEffect(() => {
    loadSkins()
  }, [loadSkins])

  useEffect(() => {
    if (skins.length === 0) return
    const valid = new Set(skins.map((s) => s.id))
    const fromHash = parseShowcaseHash().filter((id) => valid.has(id))
    setShowcaseIds((prev) => {
      if (fromHash.length) return fromHash
      const base = prev.length ? prev : readStoredShowcaseIds()
      return base.filter((id) => valid.has(id))
    })
  }, [skins])

  useEffect(() => {
    if (skins.length === 0) return
    setSelectedSkinId((prev) => {
      if (prev && skinMap.has(prev)) return prev
      return skins[0]?.id ?? null
    })
  }, [skins, skinMap])

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const toggleCategory = useCallback((categoryId) => {
    setCollapsedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(categoryId)) next.delete(categoryId)
      else next.add(categoryId)
      return next
    })
  }, [])

  const reorderWeaponSkins = useCallback((weapon, activeId, overId) => {
    setWeaponOrder((prev) => {
      const list = [...(prev[weapon] ?? [])]
      const oldIndex = list.indexOf(activeId)
      const newIndex = list.indexOf(overId)
      if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return prev
      const nextList = [...list]
      nextList.splice(oldIndex, 1)
      nextList.splice(newIndex, 0, activeId)
      return { ...prev, [weapon]: nextList }
    })
  }, [])

  const assignLoadoutSlot = useCallback((slot, skinId) => {
    setLoadout((prev) => ({ ...prev, [slot]: skinId }))
  }, [])

  const clearLoadoutSlot = useCallback((slot) => {
    setLoadout((prev) => ({ ...prev, [slot]: null }))
  }, [])

  const saveLoadout = useCallback(() => {
    const entry = {
      id: crypto.randomUUID(),
      name: `Loadout ${savedLoadouts.length + 1}`,
      ...loadout,
      savedAt: Date.now(),
    }
    setSavedLoadouts((p) => [...p, entry])
  }, [loadout, savedLoadouts.length])

  const addToShowcase = useCallback((id) => {
    setShowcaseIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const removeFromShowcase = useCallback((id) => {
    setShowcaseIds((prev) => prev.filter((x) => x !== id))
  }, [])

  const toggleShowcasePick = useCallback((id) => {
    setShowcaseIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }, [])

  const clearShowcase = useCallback(() => {
    setShowcaseIds([])
  }, [])

  const moveShowcase = useCallback((index, delta) => {
    setShowcaseIds((prev) => {
      const next = index + delta
      if (next < 0 || next >= prev.length) return prev
      const copy = [...prev]
      const [item] = copy.splice(index, 1)
      copy.splice(next, 0, item)
      return copy
    })
  }, [])

  const showcaseSkins = useMemo(
    () => showcaseIds.map((id) => skinMap.get(id)).filter(Boolean),
    [showcaseIds, skinMap],
  )

  const filteredSkins = useMemo(() => {
    let list = [...skins]
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.collection.toLowerCase().includes(q) ||
          s.weapon.toLowerCase().includes(q),
      )
    }
    if (rarityFilter !== 'all') {
      list = list.filter((s) => s.rarityLabel === rarityFilter)
    }
    if (weaponFilter !== 'all') {
      list = list.filter((s) => s.weapon === weaponFilter)
    }
    if (favoritesOnly) {
      list = list.filter((s) => favorites.has(s.id))
    }
    if (sortByCollection) {
      list.sort((a, b) =>
        a.collection.localeCompare(b.collection) || a.name.localeCompare(b.name),
      )
    }
    return list
  }, [
    skins,
    search,
    rarityFilter,
    weaponFilter,
    sortByCollection,
    favoritesOnly,
    favorites,
  ])

  const filteredIds = useMemo(() => new Set(filteredSkins.map((s) => s.id)), [filteredSkins])

  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      if (showcaseIds.length === 0) {
        localStorage.removeItem(SHOWCASE_STORAGE)
      } else {
        localStorage.setItem(SHOWCASE_STORAGE, JSON.stringify(showcaseIds))
      }
    } catch {
      /* ignore */
    }
  }, [showcaseIds])

  const value = useMemo(
    () => ({
      skins,
      skinsStatus,
      skinsError,
      refetchSkins: loadSkins,
      skinMap,
      CATEGORIES,
      activeTab,
      setActiveTab,
      selectedSkinId,
      setSelectedSkinId,
      equippedSkinId,
      setEquippedSkinId,
      favorites,
      toggleFavorite,
      collapsedCategories,
      toggleCategory,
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
      weaponOrder,
      setWeaponOrder,
      reorderWeaponSkins,
      loadout,
      assignLoadoutSlot,
      clearLoadoutSlot,
      saveLoadout,
      savedLoadouts,
      filteredSkins,
      filteredIds,
      showcaseIds,
      showcaseSkins,
      addToShowcase,
      removeFromShowcase,
      toggleShowcasePick,
      clearShowcase,
      moveShowcase,
    }),
    [
      skins,
      skinsStatus,
      skinsError,
      loadSkins,
      skinMap,
      activeTab,
      selectedSkinId,
      equippedSkinId,
      favorites,
      toggleFavorite,
      collapsedCategories,
      toggleCategory,
      builderMode,
      search,
      rarityFilter,
      weaponFilter,
      sortByCollection,
      favoritesOnly,
      weaponOrder,
      reorderWeaponSkins,
      loadout,
      assignLoadoutSlot,
      clearLoadoutSlot,
      saveLoadout,
      savedLoadouts,
      filteredSkins,
      filteredIds,
      showcaseIds,
      showcaseSkins,
      addToShowcase,
      removeFromShowcase,
      toggleShowcasePick,
      clearShowcase,
      moveShowcase,
    ],
  )

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const ctx = useContext(InventoryContext)
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider')
  return ctx
}
