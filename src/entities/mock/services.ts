import type { ServiceEntity } from '@/entities/types'
import { imageUrl } from '@/entities/mock/images'

export const mockServices: ServiceEntity[] = [
  {
    id: 'srv_coastal_electrics',
    type: 'service',
    slug: 'coastal-electrics',
    name: 'Coastal Electrics',
    category: 'electricians',
    description: 'Reliable residential and rental-turnover electrical work with clear scheduling.',
    location: { area: 'Benidorm' },
    contact: { phone: '+34 600 100 100', whatsapp: 'https://wa.me/34600100100' },
    images: [
      {
        url: imageUrl(
          'realistic electrician working in a modern Spanish apartment, tidy tools, warm neutral tones, calm trustworthy vibe, documentary photography',
          'landscape_4_3',
        ),
        alt: 'Electrician at work',
      },
    ],
    tags: ['residential', 'turnovers', 'reliable'],
    verification_status: 'verified',
    last_verified: '2026-05-07',
    serviceArea: 'Benidorm + nearby',
  },
  {
    id: 'srv_poniente_plumbing',
    type: 'service',
    slug: 'poniente-plumbing',
    name: 'Poniente Plumbing',
    category: 'plumbers',
    description: 'Fast diagnosis, clean finish, and practical advice for recurring issues.',
    location: { area: 'Poniente' },
    contact: { phone: '+34 600 100 101' },
    images: [
      {
        url: imageUrl(
          'realistic plumber repairing sink in bright bathroom, clean tools, calm professional atmosphere, natural light, documentary photography',
          'landscape_4_3',
        ),
        alt: 'Plumber repairing a sink',
      },
    ],
    tags: ['emergency', 'maintenance'],
    verification_status: 'needs_review',
    last_verified: '2026-03-18',
    serviceArea: 'Benidorm',
  },
  {
    id: 'srv_sandstone_cleaning',
    type: 'service',
    slug: 'sandstone-cleaning',
    name: 'Sandstone Cleaning',
    category: 'cleaners',
    description: 'Short-notice cleans and deep cleans with consistent checklists.',
    location: { area: 'Levante' },
    contact: { website: 'https://example.com' },
    images: [
      {
        url: imageUrl(
          'realistic professional cleaner preparing linens and towels in a coastal apartment, soft neutral tones, calm organized mood, documentary photography',
          'landscape_4_3',
        ),
        alt: 'Cleaner preparing linens',
      },
    ],
    tags: ['turnovers', 'deep-clean', 'checklists'],
    verification_status: 'verified',
    last_verified: '2026-05-02',
    serviceArea: 'Benidorm',
  },
  {
    id: 'srv_move_smoothly',
    type: 'service',
    slug: 'move-smoothly',
    name: 'Move Smoothly',
    category: 'removals',
    description: 'Small moves, careful handling, clear time windows. No drama.',
    location: { area: 'Benidorm' },
    contact: { phone: '+34 600 100 103' },
    images: [
      {
        url: imageUrl(
          'realistic moving team carrying boxes into an apartment building in Spain, sunlight, calm professional mood, documentary photography',
          'landscape_4_3',
        ),
        alt: 'Removals team with boxes',
      },
    ],
    tags: ['moves', 'careful'],
    verification_status: 'unverified',
  },
  {
    id: 'srv_admin_ally',
    type: 'service',
    slug: 'admin-ally',
    name: 'Admin Ally',
    category: 'legal-admin',
    description: 'Help with appointments, paperwork, translations, and local admin friction.',
    location: { area: 'Centre' },
    contact: { email: 'hello@example.com' },
    images: [
      {
        url: imageUrl(
          'realistic calm office desk with documents and laptop, mediterranean light, minimal styling, trustworthy vibe, film photography',
          'landscape_4_3',
        ),
        alt: 'Calm admin desk setup',
      },
    ],
    tags: ['paperwork', 'translations'],
    verification_status: 'verified',
    last_verified: '2026-04-28',
  },
  {
    id: 'srv_local_tech_support',
    type: 'service',
    slug: 'local-tech-support',
    name: 'Local Tech Support',
    category: 'tech-support',
    description: 'Wi-Fi, CCTV, small business setups, and practical troubleshooting on-site.',
    location: { area: 'Benidorm' },
    contact: { website: 'https://example.com' },
    images: [
      {
        url: imageUrl(
          'realistic technician configuring router and small network, coastal apartment setting, calm professional mood, documentary photography',
          'landscape_4_3',
        ),
        alt: 'Technician configuring router',
      },
    ],
    tags: ['wifi', 'cctv', 'on-site'],
    verification_status: 'verified',
    last_verified: '2026-05-11',
  },
]
