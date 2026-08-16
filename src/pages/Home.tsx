import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EntityGrid from '@/components/EntityGrid'
import SectionHeader from '@/components/SectionHeader'
import { api } from '@/services/api'
import type { AnyEntity, GuideEntity, RentalEntity, ServiceEntity, VenueEntity } from '@/entities/types'

type Featured = {
  places: VenueEntity[]
  services: ServiceEntity[]
  stays: RentalEntity[]
  guides: GuideEntity[]
}

export default function Home() {
  const [featured, setFeatured] = useState<Featured>({
    places: [],
    services: [],
    stays: [],
    guides: [],
  })

  useEffect(() => {
    let cancelled = false
    Promise.all([
      api.listPlaces({ limit: 3 }),
      api.listServices({ limit: 3 }),
      api.listStays({ limit: 3 }),
      api.listGuides({ limit: 3 }),
    ]).then(([places, services, stays, guides]) => {
      if (cancelled) return
      setFeatured({ places: places.data, services: services.data, stays: stays.data, guides: guides.data })
    })
    return () => {
      cancelled = true
    }
  }, [])

  const highlights: AnyEntity[] = useMemo(() => {
    const a: AnyEntity[] = []
    if (featured.places[0]) a.push(featured.places[0])
    if (featured.stays[0]) a.push(featured.stays[0])
    if (featured.services[0]) a.push(featured.services[0])
    return a
  }, [featured.places, featured.services, featured.stays])

  return (
    <div className="space-y-14">
      <section className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50/70 px-3 py-1 text-xs font-medium text-sky-900 backdrop-blur dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-100">
            Curated-first - Verified where possible
          </div>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-sky-950 dark:text-sky-50 sm:text-5xl">
            Verified local intelligence for Benidorm.
          </h1>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-sky-800 dark:text-sky-200">
            Calm discovery for places, services, stays, and guides. No feeds, no reviews, no noise. Just a short list you
            can trust.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/places"
              className="inline-flex min-h-11 items-center rounded-full bg-sky-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-sky-300 dark:text-sky-950"
            >
              Explore places
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center rounded-full border border-sky-200 bg-white px-5 py-2.5 text-sm font-medium text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900/40"
            >
              Find services
            </Link>
          </div>
        </div>

        <div className="md:col-span-5">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 shadow-sm backdrop-blur dark:border-sky-900 dark:bg-sky-950/60 sm:rounded-3xl sm:p-5">
            <div className="text-xs font-medium tracking-wide text-sky-700 dark:text-sky-300">Curated highlights</div>
            <div className="mt-3">
              {highlights.length > 0 ? <EntityGrid items={highlights} /> : <div className="h-40 animate-pulse" />}
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionHeader title="Featured places" subtitle="A calm short list across key venue categories." actionLabel="View all" actionHref="/places" />
        <EntityGrid items={featured.places} />
      </section>

      <section className="space-y-4">
        <SectionHeader title="Featured services" subtitle="Operationally reliable local providers and support." actionLabel="View all" actionHref="/services" />
        <EntityGrid items={featured.services} />
      </section>

      <section className="space-y-4">
        <SectionHeader title="Featured stays" subtitle="Integration-ready discovery layer with curated mock data in V1." actionLabel="View all" actionHref="/stay" />
        <EntityGrid items={featured.stays} />
      </section>

      <section className="space-y-4">
        <SectionHeader title="Guides" subtitle="Editorial local guidance to reduce friction." actionLabel="View all" actionHref="/guides" />
        <EntityGrid items={featured.guides} />
      </section>
    </div>
  )
}
