import EntityCard from '@/components/EntityCard'
import type { AnyEntity } from '@/entities/types'

type Props = {
  items: AnyEntity[]
}

export default function EntityGrid({ items }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((entity) => (
        <EntityCard key={entity.id} entity={entity} />
      ))}
    </div>
  )
}

