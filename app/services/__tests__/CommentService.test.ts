import { describe, it, expect, vi } from 'vitest'
import { CommentService } from '../CommentService'

const createMockApi = () => ({
  get: vi.fn(),
  post: vi.fn(),
  delete: vi.fn(),
})

describe('CommentService', () => {
  it('getByPublication calls GET with encoded publication IRI', async () => {
    const api = createMockApi()
    const pubIri = '/api/publications/1'
    api.get.mockResolvedValue({ 'hydra:member': [] })

    await CommentService.getByPublication(api, pubIri)

    expect(api.get).toHaveBeenCalledWith(
      `/api/ws-b/comments?publication=${encodeURIComponent(pubIri)}`,
    )
  })

  it('create calls POST with body and publication', async () => {
    const api = createMockApi()
    const payload = { body: 'Great post!', publication: '/api/publications/1' }
    const mockComment = { '@id': '/api/comments/1', ...payload }
    api.post.mockResolvedValue(mockComment)

    const result = await CommentService.create(api, payload)

    expect(api.post).toHaveBeenCalledWith('/api/ws-b/comments', payload)
    expect(result.body).toBe('Great post!')
  })

  it('delete calls DELETE with id', async () => {
    const api = createMockApi()
    api.delete.mockResolvedValue(undefined)

    await CommentService.delete(api, '1')

    expect(api.delete).toHaveBeenCalledWith('/api/ws-b/comments/1')
  })
})
