import { mockCommunityResources } from '@/entities/mock/community'
import { mockGuides } from '@/entities/mock/guides'
import { mockPlaces } from '@/entities/mock/places'
import { mockServices } from '@/entities/mock/services'
import { mockStays } from '@/entities/mock/stays'
import type { BenidormCoolApi, ListQuery } from '@/services/api/types'
import type {
  CommunityResourceEntity,
  GuideEntity,
  RentalEntity,
  ServiceEntity,
  VenueEntity,
} from '@/entities/types'

function includesQuery(value: string | undefined, q: string) {
  return (value ?? '').toLowerCase().includes(q.toLowerCase())
}

function filterList<T extends { name: string; category: string; tags: string[]; description?: string }>(
  items: T[],
  query?: ListQuery,
) {
  const q = query?.q?.trim()
  const category = query?.category?.trim()
  const tags = query?.tags?.filter(Boolean) ?? []

  let result = items
  if (q) {
    result = result.filter((item) =>
      includesQuery(item.name, q) || includesQuery(item.description, q) || item.tags.some((t) => includesQuery(t, q)),
    )
  }
  if (category) {
    result = result.filter((item) => item.category === category)
  }
  if (tags.length > 0) {
    result = result.filter((item) => tags.every((t) => item.tags.includes(t)))
  }
  if (query?.limit && query.limit > 0) {
    result = result.slice(0, query.limit)
  }
  return result
}

function bySlug<T extends { slug: string }>(items: T[], slug: string): T | null {
  return items.find((i) => i.slug === slug) ?? null
}

export function createMockApi(): BenidormCoolApi {
  return {
    async listPlaces(query) {
      const data: VenueEntity[] = filterList(mockPlaces, query)
      return { data }
    },
    async getPlaceBySlug(slug) {
      const data: VenueEntity | null = bySlug(mockPlaces, slug)
      return { data }
    },
    async listServices(query) {
      const data: ServiceEntity[] = filterList(mockServices, query)
      return { data }
    },
    async getServiceBySlug(slug) {
      const data: ServiceEntity | null = bySlug(mockServices, slug)
      return { data }
    },
    async listStays(query) {
      const data: RentalEntity[] = filterList(mockStays, query)
      return { data }
    },
    async getStayBySlug(slug) {
      const data: RentalEntity | null = bySlug(mockStays, slug)
      return { data }
    },
    async listGuides(query) {
      const data: GuideEntity[] = filterList(mockGuides, query)
      return { data }
    },
    async getGuideBySlug(slug) {
      const data: GuideEntity | null = bySlug(mockGuides, slug)
      return { data }
    },
    async listCommunityResources(query) {
      const data: CommunityResourceEntity[] = filterList(mockCommunityResources, query)
      return { data }
    },
  }
}

