import { useCallback } from 'react'
import EntityDetailPage from '@/pages/_shared/EntityDetailPage'
import { api } from '@/services/api'

export default function GuideDetail() {
  const fetchBySlug = useCallback(async (slug: string) => (await api.getGuideBySlug(slug)).data, [])
  return <EntityDetailPage type="guide" fetchBySlug={fetchBySlug} />
}

