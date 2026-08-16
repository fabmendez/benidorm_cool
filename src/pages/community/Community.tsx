import { useEffect, useMemo, useState } from 'react'
import SectionHeader from '@/components/SectionHeader'
import Badge from '@/components/Badge'
import Empty from '@/components/Empty'
import { api } from '@/services/api'
import type { CommunityResourceEntity } from '@/entities/types'

function verificationTone(status: CommunityResourceEntity['verification_status']) {
  if (status === 'verified') return { label: 'Verified', tone: 'good' as const }
  if (status === 'needs_review') return { label: 'Needs review', tone: 'warn' as const }
  return { label: 'Unverified', tone: 'neutral' as const }
}

export default function Community() {
  const [items, setItems] = useState<CommunityResourceEntity[]>([])

  useEffect(() => {
    let cancelled = false
    api.listCommunityResources({ limit: 60 }).then((r) => {
      if (cancelled) return
      setItems(r.data)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const groups = useMemo(() => {
    const map = new Map<string, CommunityResourceEntity[]>()
    for (const item of items) {
      const key = item.resourceGroup ?? 'Resources'
      const group = map.get(key) ?? []
      group.push(item)
      map.set(key, group)
    }
    return Array.from(map.entries())
  }, [items])

  return (
    <div className="space-y-7">
      <SectionHeader
        title="Community"
        subtitle="Lightweight local resources and practical starting points. No forums."
      />

      {groups.length === 0 ? (
        <Empty
          title="No community resources yet"
          description="This section is ready for curated resources, but no entries are available yet."
        />
      ) : null}

      <div className="space-y-8">
        {groups.map(([group, groupItems]) => (
          <section key={group} className="space-y-3">
            <h2 className="font-display text-2xl text-sky-950 dark:text-sky-50">{group}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {groupItems.map((item) => {
                const v = verificationTone(item.verification_status)
                const img = item.images[0]
                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm dark:border-sky-900 dark:bg-sky-950"
                  >
                    <div className="relative aspect-[16/10] bg-sky-50 dark:bg-sky-900/40">
                      {img ? <img src={img.url} alt={img.alt ?? item.name} className="h-full w-full object-cover" /> : null}
                      <div className="absolute left-3 top-3">
                        <Badge label={v.label} tone={v.tone} />
                      </div>
                    </div>
                    <div className="space-y-2 p-4">
                      <div className="font-display text-lg text-sky-950 dark:text-sky-50">{item.name}</div>
                      {item.description ? (
                        <div className="text-sm leading-relaxed text-sky-800 dark:text-sky-200">{item.description}</div>
                      ) : null}
                      {item.tags.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded-full bg-sky-100 px-2 py-1 text-[11px] text-sky-900 dark:bg-sky-900 dark:text-sky-100"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
