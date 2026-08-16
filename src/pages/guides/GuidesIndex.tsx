import { useCallback } from 'react'
import EntityIndexPage from '@/pages/_shared/EntityIndexPage'
import { api, type ListQuery } from '@/services/api'

const categories = [{ value: 'guide', label: 'Guides' }]

export default function GuidesIndex() {
  const fetchList = useCallback(async (query?: ListQuery) => (await api.listGuides(query)).data, [])

  return (
    <EntityIndexPage
      title="Guides"
      subtitle="Editorial local guidance. Built for calm, practical understanding."
      categories={categories}
      fetchList={fetchList}
    />
  )
}
