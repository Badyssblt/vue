import { describe, it, expect, vi } from 'vitest'
import { ChannelService } from '../ChannelService'

const createMockApi = () => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  delete: vi.fn(),
})

describe('ChannelService', () => {
  it('getAll calls GET /api/ws-b/channels', async () => {
    const api = createMockApi()
    const mockData = { 'hydra:member': [{ id: '1', name: 'general', slug: 'general' }] }
    api.get.mockResolvedValue(mockData)

    const result = await ChannelService.getAll(api)

    expect(api.get).toHaveBeenCalledWith('/api/ws-b/channels')
    expect(result).toEqual(mockData)
  })

  it('getBySlug calls GET with the slug', async () => {
    const api = createMockApi()
    const mockChannel = { id: '1', name: 'general', slug: 'general' }
    api.get.mockResolvedValue(mockChannel)

    const result = await ChannelService.getBySlug(api, 'general')

    expect(api.get).toHaveBeenCalledWith('/api/ws-b/channels/general')
    expect(result).toEqual(mockChannel)
  })

  it('create calls POST with payload', async () => {
    const api = createMockApi()
    const payload = { name: 'test', slug: 'test' }
    const mockResponse = { id: '2', ...payload }
    api.post.mockResolvedValue(mockResponse)

    const result = await ChannelService.create(api, payload as any)

    expect(api.post).toHaveBeenCalledWith('/api/ws-b/channels', payload)
    expect(result).toEqual(mockResponse)
  })

  it('update calls PATCH with id and payload', async () => {
    const api = createMockApi()
    const payload = { name: 'updated' }
    api.patch.mockResolvedValue({ id: '1', ...payload })

    await ChannelService.update(api, '1', payload)

    expect(api.patch).toHaveBeenCalledWith('/api/ws-b/channels/1', payload)
  })

  it('delete calls DELETE with id', async () => {
    const api = createMockApi()
    api.delete.mockResolvedValue(undefined)

    await ChannelService.delete(api, '1')

    expect(api.delete).toHaveBeenCalledWith('/api/ws-b/channels/1')
  })
})
