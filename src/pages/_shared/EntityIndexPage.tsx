import { useEffect, useMemo, useState } from 'react'
import Empty from '@/components/Empty'
import EntityGrid from '@/components/EntityGrid'
import FilterShell from '@/components/FilterShell'
import SectionHeader from '@/components/SectionHeader'
import type { AnyEntity } from '@/entities/types'
import type { ListQuery } from '@/services/api'

type CategoryOption = { value: string; label: string }

type Props = {
  title: string
  subtitle: string
  categories: CategoryOption[]
  fetchList: (query?: ListQuery) => Promise<AnyEntity[]>
}

export default function EntityIndexPage({ title, subtitle, categories, fetchList }: Props) {
  const [q, setQ] = useState('')
  const [category, setCategory] = useState<string | undefined>(undefined)
  const [items, setItems] = useState<AnyEntity[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    const query: ListQuery = { q, category, limit: 60 }
    setIsLoading(true)
    fetchList(query).then((data) => {
      if (cancelled) return
      setItems(data)
      setIsLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [q, category, fetchList])

  const filteredSubtitle = useMemo(() => {
    if (!category) return subtitle
    const selected = categories.find((c) => c.value === category)?.label
    return selected ? `${subtitle} - ${selected}` : subtitle
  }, [category, categories, subtitle])

  const hasActiveFilter = q.trim().length > 0 || Boolean(category)

  return (
    <div className="space-y-6">
      <SectionHeader title={title} subtitle={filteredSubtitle} />
      <FilterShell
        query={q}
        onQueryChange={setQ}
        categories={categories}
        activeCategory={category}
        onCategoryChange={setCategory}
      />
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-sky-200 bg-sky-50/70 dark:border-sky-900 dark:bg-sky-950/50"
            />
          ))}
        </div>
      ) : items.length > 0 ? (
        <EntityGrid items={items} />
      ) : (
        <Empty
          title={hasActiveFilter ? 'No matching entries' : 'No curated entries yet'}
          description={
            hasActiveFilter
              ? 'Try a broader search or return to all categories.'
              : 'This section is ready for curated content, but no entries are available yet.'
          }
        />
      )}
    </div>
  )
}
