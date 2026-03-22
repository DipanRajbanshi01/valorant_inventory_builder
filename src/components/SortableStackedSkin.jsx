import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { SkinCard } from './SkinCard'

export function SortableStackedSkin({
  skin,
  weapon,
  selected,
  favorite,
  stacked,
  builderMode,
  onSelect,
  zIndex,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: skin.id,
    disabled: !builderMode,
    data: { type: 'skin', weapon, skinId: skin.id },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : zIndex,
  }

  return (
    <div ref={setNodeRef} style={style} className="relative">
      <SkinCard
        skin={skin}
        selected={selected}
        favorite={favorite}
        stacked={stacked}
        builderMode={builderMode}
        onSelect={onSelect}
        dragAttributes={builderMode ? attributes : undefined}
        dragListeners={builderMode ? listeners : undefined}
        isDragging={isDragging}
      />
    </div>
  )
}
