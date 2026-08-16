import { useCallback } from 'react'
import EntityIndexPage from '@/pages/_shared/EntityIndexPage'
import { api, type ListQuery } from '@/services/api'

const categories = [
  { value: 'bars', label: 'Bars' },
  { value: 'restaurants', label: 'Restaurants' },
  { value: 'cafes', label: 'Cafes' },
  { value: 'beach-clubs', label: 'Beach clubs' },
  { value: 'nightlife', label: 'Nightlife' },
]

export default function PlacesIndex() {
  const fetchList = useCallback(async (query?: ListQuery) => (await api.listPlaces(query)).data, [])

  return (
    <EntityIndexPage
      title="Places"
      subtitle="Curated venues across Benidorm. Calm browsing, image-forward, trust-first."
      categories={categories}
      fetchList={fetchList}
    />
  )
}
