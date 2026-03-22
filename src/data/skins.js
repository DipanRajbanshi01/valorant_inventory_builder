/** Offline fallback if valorant-api.com is unreachable */
function skinImage(label) {
  const safe = encodeURIComponent(label.replace(/\s+/g, '+'))
  return `https://placehold.co/320x200/1e293b/e2e8f0/png?font=montserrat&text=${safe}`
}

function fallbackEntry(weapon, name, collection, rarityLabel, glowTier, extra = {}) {
  return {
    id: `${weapon}_${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
    weapon,
    name,
    collection,
    rarity: glowTier,
    rarityLabel,
    tierDevName: 'Select',
    price: extra.price ?? 1775,
    variants: extra.variants ?? ['#e2e8f0', '#38bdf8', '#a855f7', '#fbbf24'],
    image: skinImage(name),
    cardTheme: extra.cardTheme,
  }
}

export const FALLBACK_SKINS = [
  fallbackEntry('Classic', 'Prime Classic', 'Prime', 'Exclusive Edition', 'Legendary'),
  fallbackEntry('Vandal', 'Reaver Vandal', 'Reaver', 'Exclusive Edition', 'Legendary'),
  fallbackEntry('Operator', 'Forsaken Operator', 'Forsaken', 'Exclusive Edition', 'Legendary'),
]

export const CATEGORIES = [
  {
    id: 'sidearms',
    title: 'Sidearms',
    weapons: ['Classic', 'Shorty', 'Frenzy', 'Ghost', 'Sheriff', 'Bandit'],
  },
  {
    id: 'smgs',
    title: 'SMGs',
    weapons: ['Stinger', 'Spectre'],
  },
  {
    id: 'shotguns',
    title: 'Shotguns',
    weapons: ['Bucky', 'Judge'],
  },
  {
    id: 'rifles',
    title: 'Rifles',
    weapons: ['Bulldog', 'Guardian', 'Phantom', 'Vandal'],
  },
  {
    id: 'snipers',
    title: 'Snipers',
    weapons: ['Marshal', 'Operator', 'Outlaw'],
  },
  {
    id: 'machine',
    title: 'Machine Guns',
    weapons: ['Ares', 'Odin'],
  },
  {
    id: 'melee',
    title: 'Melee',
    weapons: ['Melee'],
  },
]

export const RARITY_FILTER_OPTIONS = [
  'all',
  'Standard',
  'Select Edition',
  'Deluxe Edition',
  'Premium Edition',
  'Exclusive Edition',
  'Ultra Edition',
]
