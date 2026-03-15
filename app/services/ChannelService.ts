import type { Channel } from '~/types/channel'

export const ChannelService = {
  getAll: (api: any): Promise<any> =>
    api.get('/api/ws-b/channels'),

  getBySlug: (api: any, slug: string | number): Promise<Channel> =>
    api.get(`/api/ws-b/channels/${slug}`),

  create: (api: any, payload: Omit<Channel, 'id'>): Promise<Channel> =>
    api.post('/api/ws-b/channels', payload),

  update: (api: any, id: string | number, payload: Partial<Channel>): Promise<Channel> =>
    api.patch(`/api/ws-b/channels/${id}`, payload),

  delete: (api: any, id: string | number): Promise<void> =>
    api.delete(`/api/ws-b/channels/${id}`),
}
