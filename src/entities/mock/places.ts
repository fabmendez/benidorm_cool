import type { VenueEntity } from '@/entities/types'
import { imageUrl } from '@/entities/mock/images'

export const mockPlaces: VenueEntity[] = [
  {
    id: 'plc_sunset_veranda',
    type: 'venue',
    slug: 'sunset-veranda',
    name: 'Sunset Veranda',
    category: 'beach-clubs',
    description: 'Sea-facing terrace for calm drinks, golden hour snacks, and soft music.',
    location: { area: 'Poniente', address: 'Benidorm seafront' },
    contact: {
      website: 'https://example.com',
      googleMapsUrl: 'https://maps.google.com',
    },
    images: [
      {
        url: imageUrl(
          'realistic coastal beach club terrace in Benidorm at sunset, warm sand stone textures, rattan chairs, sea view, calm modern mediterranean aesthetic, soft shadows, film photography, 35mm',
        ),
        alt: 'Sea-facing terrace at sunset',
      },
    ],
    tags: ['sea-view', 'sunset', 'terrace'],
    verification_status: 'verified',
    last_verified: '2026-05-01',
    priceBand: '$$',
  },
  {
    id: 'plc_old_town_tapas',
    type: 'venue',
    slug: 'old-town-tapas-corner',
    name: 'Old Town Tapas Corner',
    category: 'restaurants',
    description: 'Small plates, local wine, and an unhurried corner table in the Old Town.',
    location: { area: 'Old Town', address: 'Carrer Major, Benidorm' },
    contact: { phone: '+34 600 000 000', googleMapsUrl: 'https://maps.google.com' },
    images: [
      {
        url: imageUrl(
          'realistic Spanish tapas bar interior, wood and ceramic textures, warm lighting, calm editorial composition, small plates on marble counter, mediterranean atmosphere, film photography',
        ),
        alt: 'Tapas bar interior',
      },
    ],
    tags: ['tapas', 'local-wine', 'old-town'],
    verification_status: 'verified',
    last_verified: '2026-04-12',
    priceBand: '$$',
  },
  {
    id: 'plc_morning_cafe',
    type: 'venue',
    slug: 'morning-salt-cafe',
    name: 'Morning Salt Cafe',
    category: 'cafes',
    description: 'Light roast coffee and pastries with a bright, airy coastal feel.',
    location: { area: 'Levante', address: 'Near the promenade' },
    contact: { instagram: 'https://instagram.com', googleMapsUrl: 'https://maps.google.com' },
    images: [
      {
        url: imageUrl(
          'realistic modern coastal cafe in Spain, white plaster walls, pale wood, linen textures, sunlight, minimal signage, espresso and pastry on table, calm aesthetic, film photo',
        ),
        alt: 'Coastal cafe with sunlight',
      },
    ],
    tags: ['coffee', 'pastries', 'calm'],
    verification_status: 'verified',
    last_verified: '2026-05-10',
    priceBand: '$',
  },
  {
    id: 'plc_poolside_listening',
    type: 'venue',
    slug: 'poolside-listening-bar',
    name: 'Poolside Listening Bar',
    category: 'bars',
    description: 'A quieter bar concept: great sound, clean cocktails, and soft lighting.',
    location: { area: 'Rincon de Loix', address: 'Benidorm' },
    contact: { website: 'https://example.com', googleMapsUrl: 'https://maps.google.com' },
    images: [
      {
        url: imageUrl(
          'realistic intimate cocktail bar with pool reflections, deep navy and sea teal accents, soft lighting, minimal decor, calm modern coastal style, film photography',
        ),
        alt: 'Calm cocktail bar',
      },
    ],
    tags: ['cocktails', 'sound', 'late'],
    verification_status: 'needs_review',
    last_verified: '2026-03-22',
    priceBand: '$$',
  },
  {
    id: 'plc_seafood_counter',
    type: 'venue',
    slug: 'seafood-counter',
    name: 'Seafood Counter',
    category: 'restaurants',
    description: 'Fresh market seafood cooked simply; quick lunch energy without the chaos.',
    location: { area: 'Centre', address: 'Benidorm' },
    contact: { phone: '+34 600 000 111', googleMapsUrl: 'https://maps.google.com' },
    images: [
      {
        url: imageUrl(
          'realistic Spanish seafood counter lunch scene, stainless and marble textures, grilled fish, lemons, coastal colors, clean composition, film photography',
        ),
        alt: 'Seafood counter lunch',
      },
    ],
    tags: ['seafood', 'lunch', 'fresh'],
    verification_status: 'verified',
    last_verified: '2026-05-03',
    priceBand: '$$',
  },
  {
    id: 'plc_night_stroll',
    type: 'venue',
    slug: 'night-stroll-rooftop',
    name: 'Night Stroll Rooftop',
    category: 'nightlife',
    description: 'Rooftop views with restrained energy: a late drink, a breeze, and city lights.',
    location: { area: 'Centre', address: 'Benidorm' },
    contact: { website: 'https://example.com', googleMapsUrl: 'https://maps.google.com' },
    images: [
      {
        url: imageUrl(
          'realistic rooftop bar in Benidorm at night, city lights, calm crowd, modern mediterranean design, sea breeze mood, soft shadows, film photography',
        ),
        alt: 'Rooftop bar at night',
      },
    ],
    tags: ['rooftop', 'views', 'late'],
    verification_status: 'verified',
    last_verified: '2026-04-29',
    priceBand: '$$$',
  },
]
