export type VerificationStatus = 'unverified' | 'verified' | 'needs_review'

export type EntityType =
  | 'venue'
  | 'service'
  | 'rental'
  | 'guide'
  | 'event'
  | 'community-resource'

export type EntityImage = {
  url: string
  alt?: string
}

export type GeoLocation = {
  area?: string
  address?: string
  lat?: number
  lng?: number
}

export type ContactInfo = {
  phone?: string
  website?: string
  email?: string
  whatsapp?: string
  instagram?: string
  googleMapsUrl?: string
}

export type BaseEntity = {
  id: string
  type: EntityType
  slug: string
  name: string
  category: string
  description?: string
  location?: GeoLocation
  contact?: ContactInfo
  images: EntityImage[]
  tags: string[]
  verification_status: VerificationStatus
  last_verified?: string
}

export type VenueEntity = BaseEntity & {
  type: 'venue'
  priceBand?: '$' | '$$' | '$$$'
}

export type ServiceEntity = BaseEntity & {
  type: 'service'
  serviceArea?: string
}

export type RentalEntity = BaseEntity & {
  type: 'rental'
  bedrooms?: number
  sleeps?: number
}

export type GuideEntity = BaseEntity & {
  type: 'guide'
  content: string
  readingTimeMinutes?: number
}

export type EventEntity = BaseEntity & {
  type: 'event'
  startDate?: string
  endDate?: string
}

export type CommunityResourceEntity = BaseEntity & {
  type: 'community-resource'
  resourceGroup?: string
}

export type AnyEntity =
  | VenueEntity
  | ServiceEntity
  | RentalEntity
  | GuideEntity
  | EventEntity
  | CommunityResourceEntity
