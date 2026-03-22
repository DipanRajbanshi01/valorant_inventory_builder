const API = 'https://valorant-api.com/v1'

const TIER_VP = {
  Select: 875,
  Deluxe: 1275,
  Premium: 1775,
  Exclusive: 2175,
  Ultra: 2475,
}

/** Maps API tier to SkinCard glow buckets */
function glowTierFromDevName(devName) {
  switch (devName) {
    case 'Deluxe':
      return 'Rare'
    case 'Premium':
      return 'Epic'
    case 'Exclusive':
    case 'Ultra':
      return 'Legendary'
    case 'Select':
    default:
      return 'Common'
  }
}

function cleanDisplayName(name) {
  return String(name ?? '')
    .replace(/\r\n/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function pickImage(skin) {
  if (skin.displayIcon) return skin.displayIcon
  const ch =
    skin.chromas?.find((c) => c.fullRender || c.displayIcon) ?? skin.chromas?.[0]
  if (ch?.fullRender) return ch.fullRender
  if (ch?.displayIcon) return ch.displayIcon
  const lv = skin.levels?.find((l) => l.displayIcon)
  return lv?.displayIcon ?? ''
}

function pickVariants(skin) {
  if (!skin.chromas?.length) return []
  return skin.chromas
    .map((c) => c.swatch)
    .filter(Boolean)
    .slice(0, 5)
}

function pickCardTheme(displayName) {
  const n = displayName.toLowerCase()
  if (n.includes('champions')) return 'champions'
  if (n.includes('vct')) return 'vct'
  return undefined
}

function inferCollection(displayName, themeName) {
  if (themeName) return themeName
  const parts = cleanDisplayName(displayName).split(/\s+/)
  if (parts.length >= 2) return parts.slice(0, -1).join(' ')
  return 'Unknown'
}

export function buildWeaponOrderFromSkins(skinsList) {
  const order = {}
  for (const s of skinsList) {
    if (!order[s.weapon]) order[s.weapon] = []
    order[s.weapon].push(s.id)
  }
  return order
}

/**
 * Loads every weapon skin from valorant-api.com (Riot CDN images).
 * @see https://valorant-api.com/
 */
export async function fetchValorantSkins({ useSessionCache = true } = {}) {
  let cacheKey = 'valorant-skins-normalized:v1'

  const [versionRes, weaponsRes, themesRes, tiersRes] = await Promise.all([
    fetch(`${API}/version`),
    fetch(`${API}/weapons`),
    fetch(`${API}/themes`),
    fetch(`${API}/contenttiers`),
  ])

  const versionJson = await versionRes.json()
  const manifestId = versionJson.data?.manifestId ?? 'unknown'
  cacheKey = `valorant-skins-norm:${manifestId}`

  if (useSessionCache && typeof sessionStorage !== 'undefined') {
    try {
      const hit = sessionStorage.getItem(cacheKey)
      if (hit) return JSON.parse(hit)
    } catch {
      /* ignore */
    }
  }

  const [weapons, themes, tiers] = await Promise.all([
    weaponsRes.json(),
    themesRes.json(),
    tiersRes.json(),
  ])

  if (weapons.status !== 200) {
    const msg = weapons.errors?.[0]?.message ?? 'Failed to load weapons'
    throw new Error(msg)
  }

  const themeMap = new Map((themes.data ?? []).map((t) => [t.uuid, t]))
  const tierMap = new Map((tiers.data ?? []).map((t) => [t.uuid, t]))

  const out = []

  for (const weapon of weapons.data ?? []) {
    const wName = weapon.displayName
    for (const skin of weapon.skins ?? []) {
      const image = pickImage(skin)
      if (!image) continue

      const tier = skin.contentTierUuid
        ? tierMap.get(skin.contentTierUuid)
        : null
      const theme = skin.themeUuid ? themeMap.get(skin.themeUuid) : null
      const displayName = cleanDisplayName(skin.displayName)
      const rarityLabel = tier?.displayName ?? 'Standard'
      const devName = tier?.devName ?? 'Standard'
      const price =
        devName !== 'Standard' && TIER_VP[devName] != null
          ? TIER_VP[devName]
          : 0

      out.push({
        id: skin.uuid,
        weapon: wName,
        name: displayName,
        collection: inferCollection(displayName, theme?.displayName),
        rarity: glowTierFromDevName(devName === 'Standard' ? 'Select' : devName),
        rarityLabel,
        tierDevName: devName,
        price,
        variants: pickVariants(skin),
        image,
        cardTheme: pickCardTheme(displayName),
      })
    }
  }

  out.sort((a, b) => {
    const w = a.weapon.localeCompare(b.weapon)
    if (w !== 0) return w
    return a.name.localeCompare(b.name)
  })

  if (useSessionCache && typeof sessionStorage !== 'undefined') {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(out))
    } catch {
      /* quota / private mode */
    }
  }

  return out
}
