const PRIMARY_WEAPONS = new Set([
  'Bulldog',
  'Guardian',
  'Phantom',
  'Vandal',
  'Marshal',
  'Operator',
  'Ares',
  'Odin',
  'Stinger',
  'Spectre',
  'Bucky',
  'Judge',
])

const SECONDARY_WEAPONS = new Set([
  'Classic',
  'Shorty',
  'Frenzy',
  'Ghost',
  'Sheriff',
])

export function slotHintForWeapon(weapon) {
  if (weapon === 'Melee') return 'melee'
  if (SECONDARY_WEAPONS.has(weapon)) return 'secondary'
  if (PRIMARY_WEAPONS.has(weapon)) return 'primary'
  return 'primary'
}
