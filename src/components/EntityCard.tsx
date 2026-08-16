import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '@/components/Badge'
import { entityHref } from '@/entities/routing'
import type { AnyEntity } from '@/entities/types'

type Props = {
  entity: AnyEntity
}

function verificationTone(status: AnyEntity['verification_status']) {
  if (status === 'verified') return { label: 'Verified', tone: 'good' as const }
  if (status === 'needs_review') return { label: 'Needs review', tone: 'warn' as const }
  return { label: 'Unverified', tone: 'neutral' as const }
}

export default function EntityCard({ entity }: Props) {
  const href = entityHref(entity)
  const v = verificationTone(entity.verification_status)
  const image = entity.images[0]

  return (
    <Link
      to={href}
      className="group relative overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-sky-900 dark:bg-sky-950"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-sky-50 dark:bg-sky-900/40">
        {image ? (
          <img
            src={image.url}
            alt={image.alt ?? entity.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : null}
        <div className="absolute left-3 top-3">
          <Badge label={v.label} tone={v.tone} />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/0 to-black/0 opacity-80" />
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-300">
              {entity.category.replace(/-/g, ' ')}
            </div>
            <div className="mt-0.5 truncate font-display text-lg text-sky-950 dark:text-sky-50">{entity.name}</div>
          </div>
        </div>

        {entity.location?.area ? (
          <div className="flex items-center gap-1.5 text-sm text-sky-700 dark:text-sky-300">
            <MapPin className="h-4 w-4" />
            <span className="truncate">{entity.location.area}</span>
          </div>
        ) : null}

        {entity.tags.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {entity.tags.slice(0, 3).map((t) => (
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
    </Link>
  )
}
