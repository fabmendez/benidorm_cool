import type { RentalEntity } from '@/entities/types'
import { imageUrl } from '@/entities/mock/images'

export const mockStays: RentalEntity[] = [
  {
    id: 'sty_sandline_studio',
    type: 'rental',
    slug: 'sandline-studio',
    name: 'Sandline Studio',
    category: 'studio',
    description: 'Bright studio with clean lines, coastal textures, and an easy walk to the beach.',
    location: { area: 'Levante' },
    contact: { website: 'https://example.com' },
    images: [
      {
        url: imageUrl(
          'realistic modern coastal studio apartment interior in Benidorm, white plaster walls, pale wood, linen bedding, sunlight, calm editorial composition, wide angle photography',
        ),
        alt: 'Studio interior',
      },
    ],
    tags: ['studio', 'walkable', 'bright'],
    verification_status: 'verified',
    last_verified: '2026-04-30',
    bedrooms: 0,
    sleeps: 2,
  },
  {
    id: 'sty_poniente_family_flat',
    type: 'rental',
    slug: 'poniente-family-flat',
    name: 'Poniente Family Flat',
    category: 'apartment',
    description: 'Two-bedroom base for calmer beach days and practical family routines.',
    location: { area: 'Poniente' },
    contact: { website: 'https://example.com' },
    images: [
      {
        url: imageUrl(
          'realistic airy mediterranean apartment living room, sea-toned accents, soft shadows, natural light, calm modern design, film photography',
        ),
        alt: 'Apartment living room',
      },
    ],
    tags: ['family', 'two-bed', 'calm'],
    verification_status: 'needs_review',
    last_verified: '2026-03-05',
    bedrooms: 2,
    sleeps: 4,
  },
  {
    id: 'sty_old_town_balcony',
    type: 'rental',
    slug: 'old-town-balcony',
    name: 'Old Town Balcony',
    category: 'apartment',
    description: 'A compact, characterful stay with a small balcony and Old Town proximity.',
    location: { area: 'Old Town' },
    contact: { website: 'https://example.com' },
    images: [
      {
        url: imageUrl(
          'realistic small balcony in Spanish old town, terracotta tiles, white walls, morning light, calm coastal mood, film photography',
        ),
        alt: 'Old town balcony',
      },
    ],
    tags: ['old-town', 'balcony', 'character'],
    verification_status: 'verified',
    last_verified: '2026-05-08',
    bedrooms: 1,
    sleeps: 2,
  },
]
