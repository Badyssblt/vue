import { describe, it, expect, vi } from 'vitest'
import { PublicationService } from '../PublicationService'

const createMockApi = () => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
})

describe('PublicationService', () => {
  it('getByIri calls GET with the IRI', async () => {
    const api = createMockApi()
    const mockPub = { '@id': '/api/publications/1', title: 'Test', body: 'Body' }
    api.get.mockResolvedValue(mockPub)

    const result = await PublicationService.getByIri(api, '/api/publications/1')

    expect(api.get).toHaveBeenCalledWith('/api/publications/1')
    expect(result).toEqual(mockPub)
  })

  it('create calls POST with payload', async () => {
    const api = createMockApi()
    const payload = { title: 'New', body: 'Content', channel: '/api/channels/1' }
    api.post.mockResolvedValue({ '@id': '/api/publications/2', ...payload })

    const result = await PublicationService.create(api, payload)

    expect(api.post).toHaveBeenCalledWith('/api/ws-b/publications', payload)
    expect(result.title).toBe('New')
  })

  it('update calls PATCH with id and payload', async () => {
    const api = createMockApi()
    const payload = { title: 'Updated' }
    api.patch.mockResolvedValue({ '@id': '/api/publications/1', ...payload })

    await PublicationService.update(api, '1', payload)

    expect(api.patch).toHaveBeenCalledWith('/api/ws-b/publications/1', payload)
  })

  it('delete calls DELETE with id', async () => {
    const api = createMockApi()
    api.delete.mockResolvedValue(undefined)

    await PublicationService.delete(api, '1')

    expect(api.delete).toHaveBeenCalledWith('/api/ws-b/publications/1')
  })
})
