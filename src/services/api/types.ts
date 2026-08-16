import type {
  CommunityResourceEntity,
  GuideEntity,
  RentalEntity,
  ServiceEntity,
  VenueEntity,
} from '@/entities/types'

export type ListQuery = {
  q?: string
  category?: string
  tags?: string[]
  limit?: number
}

export type ApiResult<T> = {
  data: T
}

export interface BenidormCoolApi {
  listPlaces(query?: ListQuery): Promise<ApiResult<VenueEntity[]>>
  getPlaceBySlug(slug: string): Promise<ApiResult<VenueEntity | null>>

  listServices(query?: ListQuery): Promise<ApiResult<ServiceEntity[]>>
  getServiceBySlug(slug: string): Promise<ApiResult<ServiceEntity | null>>

  listStays(query?: ListQuery): Promise<ApiResult<RentalEntity[]>>
  getStayBySlug(slug: string): Promise<ApiResult<RentalEntity | null>>

  listGuides(query?: ListQuery): Promise<ApiResult<GuideEntity[]>>
  getGuideBySlug(slug: string): Promise<ApiResult<GuideEntity | null>>

  listCommunityResources(query?: ListQuery): Promise<ApiResult<CommunityResourceEntity[]>>
}
