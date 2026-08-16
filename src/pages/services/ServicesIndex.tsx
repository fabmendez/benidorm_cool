import { useCallback } from 'react'
import EntityIndexPage from '@/pages/_shared/EntityIndexPage'
import { api, type ListQuery } from '@/services/api'

const categories = [
  { value: 'electricians', label: 'Electricians' },
  { value: 'plumbers', label: 'Plumbers' },
  { value: 'cleaners', label: 'Cleaners' },
  { value: 'removals', label: 'Removals' },
  { value: 'legal-admin', label: 'Legal/Admin' },
  { value: 'property-services', label: 'Property services' },
  { value: 'tech-support', label: 'Tech support' },
]

export default function ServicesIndex() {
  const fetchList = useCallback(async (query?: ListQuery) => (await api.listServices(query)).data, [])

  return (
    <EntityIndexPage
      title="Services"
      subtitle="Verified local operators and support. Designed for practical action."
      categories={categories}
      fetchList={fetchList}
    />
  )
}
