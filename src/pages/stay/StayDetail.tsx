import { useCallback } from 'react'
import EntityDetailPage from '@/pages/_shared/EntityDetailPage'
import { api } from '@/services/api'

export default function StayDetail() {
  const fetchBySlug = useCallback(async (slug: string) => (await api.getStayBySlug(slug)).data, [])
  return <EntityDetailPage type="rental" fetchBySlug={fetchBySlug} />
}

