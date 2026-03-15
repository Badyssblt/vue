import { describe, it, expect, vi } from 'vitest'
import { MediaService } from '../MediaService'

const createMockApi = () => ({
  get: vi.fn(),
  post: vi.fn(),
  delete: vi.fn(),
})

describe('MediaService', () => {
  it('upload sends FormData with file and publication', async () => {
    const api = createMockApi()
    const file = new File(['content'], 'photo.jpg', { type: 'image/jpeg' })
    const mockMedia = { '@id': '/api/medias/1', originalName: 'photo.jpg', path: '/uploads/photo.jpg' }
    api.post.mockResolvedValue(mockMedia)

    const result = await MediaService.upload(api, file, '/api/publications/1')

    expect(api.post).toHaveBeenCalledTimes(1)
    const [url, formData] = api.post.mock.calls[0]
    expect(url).toBe('/api/ws-b/media')
    expect(formData).toBeInstanceOf(FormData)
    expect(formData.get('file')).toBe(file)
    expect(formData.get('publication')).toBe('/api/publications/1')
    expect(result).toEqual(mockMedia)
  })

  it('upload sends FormData without optional fields', async () => {
    const api = createMockApi()
    const file = new File(['data'], 'doc.pdf', { type: 'application/pdf' })
    api.post.mockResolvedValue({})

    await MediaService.upload(api, file)

    const [, formData] = api.post.mock.calls[0]
    expect(formData.get('file')).toBe(file)
    expect(formData.get('publication')).toBeNull()
    expect(formData.get('comment')).toBeNull()
  })

  it('delete calls DELETE with id', async () => {
    const api = createMockApi()
    api.delete.mockResolvedValue(undefined)

    await MediaService.delete(api, '1')

    expect(api.delete).toHaveBeenCalledWith('/api/ws-b/media/1')
  })
})
