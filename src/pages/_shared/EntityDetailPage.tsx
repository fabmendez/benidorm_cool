import { ExternalLink, MapPin, Phone } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '@/components/Badge'
import Empty from '@/components/Empty'
import SectionHeader from '@/components/SectionHeader'
import { entityBasePath } from '@/entities/routing'
import type { AnyEntity } from '@/entities/types'

type Props = {
  type: Exclude<AnyEntity['type'], 'community-resource'>
  fetchBySlug: (slug: string) => Promise<AnyEntity | null>
}

type LoadState = 'loading' | 'ready' | 'not-found'

function verificationTone(status: AnyEntity['verification_status']) {
  if (status === 'verified') return { label: 'Verified', tone: 'good' as const }
  if (status === 'needs_review') return { label: 'Needs review', tone: 'warn' as const }
  return { label: 'Unverified', tone: 'neutral' as const }
}

export default function EntityDetailPage({ type, fetchBySlug }: Props) {
  const { slug } = useParams<{ slug: string }>()
  const [entity, setEntity] = useState<AnyEntity | null>(null)
  const [loadState, setLoadState] = useState<LoadState>('loading')

  const fallbackHref = entityBasePath(type)

  useEffect(() => {
    if (!slug) {
      setLoadState('not-found')
      return
    }
    let cancelled = false
    setLoadState('loading')
    fetchBySlug(slug).then((data) => {
      if (cancelled) return
      setEntity(data)
      setLoadState(data ? 'ready' : 'not-found')
    })
    return () => {
      cancelled = true
    }
  }, [slug, fetchBySlug])

  const backHref = entity ? entityBasePath(entity.type) : fallbackHref

  const title = useMemo(() => {
    if (loadState === 'not-found') return 'Entry not found'
    if (!entity) return 'Loading'
    return entity.name
  }, [entity, loadState])

  if (loadState === 'not-found') {
    return (
      <div className="space-y-6">
        <SectionHeader title={title} subtitle="This curated entry is not available in the current directory data." />
        <Empty
          title="No entry for this link"
          description="The listing may have moved, been removed, or not yet been added to the mock data."
        />
        <Link
          to={backHref}
          className="inline-flex rounded-full bg-sky-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-sky-300 dark:text-sky-950"
        >
          Back to section
        </Link>
      </div>
    )
  }

  if (loadState === 'loading' || !entity) {
    return (
      <div className="space-y-6">
        <SectionHeader title={title} subtitle="Loading curated entry." />
        <div className="h-64 animate-pulse rounded-3xl border border-sky-200 bg-sky-50/50 dark:border-sky-900 dark:bg-sky-950/40" />
      </div>
    )
  }

  const v = verificationTone(entity.verification_status)
  const img = entity.images[0]
  const mapUrl = entity.contact?.googleMapsUrl
  const website = entity.contact?.website
  const phone = entity.contact?.phone

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center gap-2 text-sm text-sky-800 dark:text-sky-200">
        <Link
          to={backHref}
          className="rounded-full border border-sky-200 bg-white px-3 py-1 shadow-sm dark:border-sky-900 dark:bg-sky-950"
        >
          Back
        </Link>
        <span className="text-sky-400 dark:text-sky-700">/</span>
        <span className="capitalize">{entity.category.replace(/-/g, ' ')}</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-sm dark:border-sky-900 dark:bg-sky-950 sm:rounded-3xl">
            <div className="relative aspect-[16/10] bg-sky-50 dark:bg-sky-900/40 sm:aspect-[16/9]">
              {img ? <img src={img.url} alt={img.alt ?? entity.name} className="h-full w-full object-cover" /> : null}
              <div className="absolute left-4 top-4 sm:left-5 sm:top-5">
                <Badge label={v.label} tone={v.tone} />
              </div>
            </div>
            <div className="space-y-4 p-5 sm:p-6">
              <div>
                <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-300">
                  {entity.category.replace(/-/g, ' ')}
                </div>
                <h1 className="mt-1 font-display text-3xl tracking-tight text-sky-950 dark:text-sky-50 md:text-4xl">
                  {entity.name}
                </h1>
                {entity.description ? (
                  <p className="mt-3 max-w-prose text-base leading-relaxed text-sky-800 dark:text-sky-200">
                    {entity.description}
                  </p>
                ) : null}
              </div>

              {entity.tags.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {entity.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-sky-100 px-2.5 py-1 text-xs text-sky-900 dark:bg-sky-900 dark:text-sky-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              {entity.type === 'guide' ? (
                <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-4 text-sm leading-relaxed text-sky-900 backdrop-blur dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-100">
                  <div className="whitespace-pre-wrap">{entity.content}</div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-sm backdrop-blur dark:border-sky-900 dark:bg-sky-950/60 sm:rounded-3xl">
            <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-300">Key facts</div>
            <div className="mt-3 space-y-3 text-sm text-sky-900 dark:text-sky-100">
              {entity.location?.area ? (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
                  <span>{entity.location.area}</span>
                </div>
              ) : null}
              {entity.location?.address ? <div className="text-sky-800 dark:text-sky-200">{entity.location.address}</div> : null}
              {entity.last_verified ? (
                <div className="text-sky-800 dark:text-sky-200">Last verified: {entity.last_verified}</div>
              ) : null}
            </div>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5 shadow-sm backdrop-blur dark:border-sky-900 dark:bg-sky-950/60 sm:rounded-3xl">
            <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-300">Contact</div>
            <div className="mt-3 flex flex-col gap-2">
              {phone ? (
                <a
                  href={`tel:${phone}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-sky-700 px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-sky-300 dark:text-sky-950"
                >
                  <Phone className="h-4 w-4" />
                  Call
                </a>
              ) : null}
              {website ? (
                <a
                  href={website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white px-4 py-3 text-sm font-medium text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900/40"
                >
                  <ExternalLink className="h-4 w-4" />
                  Website
                </a>
              ) : null}
              {mapUrl ? (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-white px-4 py-3 text-sm font-medium text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900/40"
                >
                  <MapPin className="h-4 w-4" />
                  Maps
                </a>
              ) : null}
              {!phone && !website && !mapUrl ? (
                <div className="text-sm text-sky-800 dark:text-sky-200">Contact details coming soon.</div>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
