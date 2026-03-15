import type { Comment } from '~/types/channel'

export const CommentService = {
  getByPublication: (api: any, publicationIri: string): Promise<{ 'hydra:member': Comment[] }> =>
    api.get(`/api/ws-b/comments?publication=${encodeURIComponent(publicationIri)}`),

  create: (api: any, payload: { body: string; publication: string }): Promise<Comment> =>
    api.post('/api/ws-b/comments', payload),

  delete: (api: any, id: string): Promise<void> =>
    api.delete(`/api/ws-b/comments/${id}`),
}
