import { useCallback } from 'react'
import EntityIndexPage from '@/pages/_shared/EntityIndexPage'
import { api, type ListQuery } from '@/services/api'

const categories = [
  { value: 'studio', label: 'Studios' },
  { value: 'apartment', label: 'Apartments' },
]

export default function StayIndex() {
  const fetchList = useCallback(async (query?: ListQuery) => (await api.listStays(query)).data, [])

  return (
    <EntityIndexPage
      title="Stay"
      subtitle="A curated discovery layer connected conceptually to BENILETS. Mock curated data in V1."
      categories={categories}
      fetchList={fetchList}
    />
  )
}
