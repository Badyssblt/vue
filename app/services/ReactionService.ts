import type { Reaction, ReactionType } from '~/types/channel'

export const ReactionService = {
  create: (api: any, payload: { type: ReactionType; publication?: string; comment?: string }): Promise<Reaction> =>
    api.post('/api/ws-b/reactions', payload),

  delete: (api: any, id: string): Promise<void> =>
    api.delete(`/api/ws-b/reactions/${id}`),
}
