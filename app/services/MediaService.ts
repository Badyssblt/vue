import type { Media } from '~/types/channel'

export const MediaService = {
  upload: (api: any, file: File, publication?: string, comment?: string): Promise<Media> => {
    const formData = new FormData()
    formData.append('file', file)
    if (publication) formData.append('publication', publication)
    if (comment) formData.append('comment', comment)
    return api.post('/api/ws-b/media', formData)
  },

  delete: (api: any, id: string): Promise<void> =>
    api.delete(`/api/ws-b/media/${id}`),
}
