import type { AnyEntity, EntityType } from '@/entities/types'

export function entityBasePath(type: EntityType): string {
  switch (type) {
    case 'venue':
      return '/places'
    case 'service':
      return '/services'
    case 'rental':
      return '/stay'
    case 'guide':
      return '/guides'
    case 'event':
      return '/guides'
    case 'community-resource':
      return '/community'
  }
}

export function entityHref(entity: AnyEntity): string {
  if (entity.type === 'community-resource') {
    return '/community'
  }
  return `${entityBasePath(entity.type)}/${entity.slug}`
}
