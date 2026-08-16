import { useCallback } from 'react'
import EntityDetailPage from '@/pages/_shared/EntityDetailPage'
import { api } from '@/services/api'

export default function ServiceDetail() {
  const fetchBySlug = useCallback(async (slug: string) => (await api.getServiceBySlug(slug)).data, [])
  return <EntityDetailPage type="service" fetchBySlug={fetchBySlug} />
}

