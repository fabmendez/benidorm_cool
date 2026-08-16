import { useCallback } from 'react'
import EntityDetailPage from '@/pages/_shared/EntityDetailPage'
import { api } from '@/services/api'

export default function PlaceDetail() {
  const fetchBySlug = useCallback(async (slug: string) => (await api.getPlaceBySlug(slug)).data, [])
  return <EntityDetailPage type="venue" fetchBySlug={fetchBySlug} />
}

