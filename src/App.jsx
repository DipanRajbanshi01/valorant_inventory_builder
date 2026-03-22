import { useState, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { InventoryProvider, useInventory } from './context/InventoryContext'
import { Sidebar } from './components/Sidebar'
import { SkinPreview } from './components/SkinPreview'
import { ShowcaseShare } from './components/ShowcaseShare'
import { LoadoutBuilder } from './components/LoadoutBuilder'
import { SkinCard } from './components/SkinCard'
import { Inventory } from './pages/Inventory'

function collisionDetectionStrategy(args) {
  const { active } = args
  if (active.data.current?.type === 'skin') {
    const loadoutHits = pointerWithin({
      ...args,
      droppableContainers: args.droppableContainers.filter(({ id }) =>
        String(id).startsWith('loadout-'),
      ),
    })
    if (loadoutHits.length) return loadoutHits
  }
  const inter = rectIntersection(args)
  if (inter.length) return inter
  return closestCorners(args)
}

function AppShell() {
  const {
    skinMap,
    assignLoadoutSlot,
    setWeaponOrder,
    favorites,
    builderMode,
    setSelectedSkinId,
  } = useInventory()

  const [dragSkinId, setDragSkinId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  )

  const onDragStart = useCallback(({ active }) => {
    setDragSkinId(active.id)
  }, [])

  const onDragCancel = useCallback(() => {
    setDragSkinId(null)
  }, [])

  const onDragEnd = useCallback(
    ({ active, over }) => {
      setDragSkinId(null)
      if (!over) return

      const overId = String(over.id)
      if (overId.startsWith('loadout-')) {
        if (!builderMode) return
        const slot = overId.replace('loadout-', '')
        assignLoadoutSlot(slot, active.id)
        return
      }

      const activeWeapon = active.data.current?.weapon
      const overWeapon = over.data.current?.weapon
      if (
        builderMode &&
        activeWeapon &&
        overWeapon &&
        activeWeapon === overWeapon &&
        active.id !== over.id
      ) {
        setWeaponOrder((prev) => {
          const items = [...(prev[activeWeapon] ?? [])]
          const oldIndex = items.indexOf(active.id)
          const newIndex = items.indexOf(over.id)
          if (oldIndex < 0 || newIndex < 0) return prev
          return {
            ...prev,
            [activeWeapon]: arrayMove(items, oldIndex, newIndex),
          }
        })
      }
    },
    [assignLoadoutSlot, setWeaponOrder, builderMode],
  )

  const dragSkin = dragSkinId ? skinMap.get(dragSkinId) : null

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetectionStrategy}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragCancel={onDragCancel}
    >
      <div className="inventory-bg flex min-h-svh flex-col lg:grid lg:min-h-svh lg:grid-cols-[240px_1fr_340px]">
        <Sidebar />
        <main className="flex min-h-[60vh] min-w-0 flex-col border-white/5 lg:border-x">
          <Inventory />
        </main>
        <aside className="flex max-h-svh flex-col gap-0 overflow-y-auto border-t border-white/10 bg-slate-950/35 p-4 backdrop-blur-xl lg:max-h-svh lg:border-l lg:border-t-0">
          <SkinPreview />
          <ShowcaseShare />
          <LoadoutBuilder />
        </aside>
      </div>

      <DragOverlay dropAnimation={{ duration: 200, easing: 'ease' }}>
        {dragSkin ? (
          <div className="w-44 rotate-2 cursor-grabbing shadow-2xl">
            <SkinCard
              skin={dragSkin}
              selected={false}
              favorite={favorites.has(dragSkin.id)}
              stacked
              builderMode={false}
              onSelect={() => setSelectedSkinId(dragSkin.id)}
              isDragging
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

export default function App() {
  return (
    <InventoryProvider>
      <AppShell />
    </InventoryProvider>
  )
}
