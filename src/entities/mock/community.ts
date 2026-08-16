import type { CommunityResourceEntity } from '@/entities/types'
import { imageUrl } from '@/entities/mock/images'

export const mockCommunityResources: CommunityResourceEntity[] = [
  {
    id: 'com_health_centres',
    type: 'community-resource',
    slug: 'health-centres',
    name: 'Health & Clinics (Starting Points)',
    category: 'community',
    description: 'A few calm starting points for basic medical needs and next steps.',
    images: [
      {
        url: imageUrl(
          'realistic clean clinic waiting room in Spain, soft daylight, calm neutral palette, trustworthy editorial photography',
          'landscape_4_3',
        ),
        alt: 'Calm clinic interior',
      },
    ],
    tags: ['health', 'practical'],
    verification_status: 'verified',
    last_verified: '2026-04-20',
    resourceGroup: 'Essentials',
  },
  {
    id: 'com_transport',
    type: 'community-resource',
    slug: 'transport',
    name: 'Local Transport Basics',
    category: 'community',
    description: 'Getting around without stress: buses, taxis, and short walks that make sense.',
    images: [
      {
        url: imageUrl(
          'realistic coastal bus stop in Benidorm, clean signage, calm morning light, editorial travel photography',
          'landscape_4_3',
        ),
        alt: 'Benidorm bus stop',
      },
    ],
    tags: ['transport', 'orientation'],
    verification_status: 'verified',
    last_verified: '2026-05-09',
    resourceGroup: 'Getting Around',
  },
  {
    id: 'com_utilities',
    type: 'community-resource',
    slug: 'utilities',
    name: 'Utilities & Setup',
    category: 'community',
    description: 'Practical starting points for Wi-Fi, electricity, and basic setup questions.',
    images: [
      {
        url: imageUrl(
          'realistic modern apartment utility closet with router and breaker panel, clean organized look, calm documentary photography',
          'landscape_4_3',
        ),
        alt: 'Utilities setup',
      },
    ],
    tags: ['utilities', 'wifi', 'setup'],
    verification_status: 'needs_review',
    last_verified: '2026-02-25',
    resourceGroup: 'Essentials',
  },
]
