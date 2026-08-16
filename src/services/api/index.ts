import { createMockApi } from '@/services/api/mockClient'

export const apiMode = 'mock'
export const api = createMockApi()

export * from '@/services/api/types'
