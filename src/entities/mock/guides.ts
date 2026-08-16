import type { GuideEntity } from '@/entities/types'
import { imageUrl } from '@/entities/mock/images'

export const mockGuides: GuideEntity[] = [
  {
    id: 'gde_first_week',
    type: 'guide',
    slug: 'your-first-week-in-benidorm',
    name: 'Your First Week in Benidorm',
    category: 'guide',
    description: 'A calm orientation: where to stay, how to move, and how to avoid common friction.',
    images: [
      {
        url: imageUrl(
          'realistic Benidorm promenade in early morning, calm sea, soft light, minimal people, coastal editorial photography, wide angle',
        ),
        alt: 'Benidorm promenade at sunrise',
      },
    ],
    tags: ['orientation', 'practical', 'calm'],
    verification_status: 'verified',
    last_verified: '2026-05-05',
    content:
      'Benidorm moves fast in some places and slow in others. Start with one beach, one supermarket, one cafe, and one trusted service contact.\n\nThis guide is curated for calm discovery. Use it to build a short list you can trust, then explore with confidence.',
    readingTimeMinutes: 6,
  },
  {
    id: 'gde_areas',
    type: 'guide',
    slug: 'benidorm-areas-explained',
    name: 'Benidorm Areas, Explained',
    category: 'guide',
    description: 'Levante vs Poniente vs Old Town: the feel, the routines, and who each area suits.',
    images: [
      {
        url: imageUrl(
          'realistic aerial coastline view of Benidorm with beaches and city, calm color grading, editorial travel photography',
        ),
        alt: 'Benidorm coastline overview',
      },
    ],
    tags: ['areas', 'local-intel'],
    verification_status: 'verified',
    last_verified: '2026-04-22',
    content:
      'Levante is energetic and walkable; Poniente is calmer and often more spacious; Old Town is characterful with narrow streets and late-night pockets.\n\nPick your base by the daily routine you want, not just the view.',
    readingTimeMinutes: 7,
  },
  {
    id: 'gde_trust_signals',
    type: 'guide',
    slug: 'what-verified-means-here',
    name: 'What "Verified" Means Here',
    category: 'guide',
    description: 'A simple trust model: verified status, last verified date, and what we check.',
    images: [
      {
        url: imageUrl(
          'realistic close-up of a neat clipboard checklist on a cafe table, coastal light, minimal composition, trustworthy editorial photography',
          'landscape_4_3',
        ),
        alt: 'Checklist in soft light',
      },
    ],
    tags: ['trust', 'verification'],
    verification_status: 'verified',
    last_verified: '2026-05-12',
    content:
      'Verified means we have checked the basics recently: correct contact details, real-world presence, and consistent service.\n\nSome entries may be marked "Needs review" if they were good previously but require re-checking.',
    readingTimeMinutes: 4,
  },
  {
    id: 'gde_quiet_evenings',
    type: 'guide',
    slug: 'quiet-evenings-in-benidorm',
    name: 'Quiet Evenings in Benidorm',
    category: 'guide',
    description: 'A curated set of calmer nightlife options: rooftops, terraces, and late cafes.',
    images: [
      {
        url: imageUrl(
          'realistic Benidorm evening street scene with warm lights, calm mood, no crowd chaos, modern coastal travel photography',
        ),
        alt: 'Evening lights in Benidorm',
      },
    ],
    tags: ['evening', 'calm', 'nightlife'],
    verification_status: 'needs_review',
    last_verified: '2026-02-14',
    content:
      'Benidorm has energy, but it also has space for calm.\n\nChoose rooftops with room to breathe, terraces with sea air, and venues where you can still talk.',
    readingTimeMinutes: 5,
  },
]
