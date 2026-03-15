import type { Publication } from '~/types/channel'

export const PublicationService = {
  getByIri: (api: any, iri: string): Promise<Publication> =>
    api.get(iri),

  create: (api: any, payload: Partial<Publication>): Promise<Publication> =>
    api.post('/api/ws-b/publications', payload),

  update: (api: any, id: string, payload: Partial<Publication>): Promise<Publication> =>
    api.patch(`/api/ws-b/publications/${id}`, payload),

  delete: (api: any, id: string): Promise<void> =>
    api.delete(`/api/ws-b/publications/${id}`),
}
