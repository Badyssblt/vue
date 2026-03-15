import { defineStore } from 'pinia'
import type { Publication, ReactionType } from '~/types/channel'
import { PublicationService } from '~/services/PublicationService'
import { ReactionService } from '~/services/ReactionService'
import { MediaService } from '~/services/MediaService'

export const usePublicationStore = defineStore('publications', () => {
  const { $api } = useNuxtApp()

  // State
  const publications = ref<Publication[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')

  // Batch loading
  const publicationIds = ref<string[]>([])
  const currentIndex = ref(0)
  const batchSize = 5
  const hasMore = ref(false)
  const isLoadingMore = ref(false)

  // Getters
  const canLoadMore = computed(() => hasMore.value && !isLoadingMore.value && !loading.value)

  const filteredPublications = computed(() => {
    if (!searchQuery.value) return publications.value
    const q = searchQuery.value.toLowerCase()
    return publications.value.filter(p =>
      p.title?.toLowerCase().includes(q) ||
      p.body?.toLowerCase().includes(q) ||
      p.author?.displayName?.toLowerCase().includes(q),
    )
  })

  // Private
  const fetchById = async (iri: string): Promise<Publication | null> => {
    try {
      return await PublicationService.getByIri($api, iri)
    } catch {
      return null
    }
  }

  const loadBatch = async (reset = false) => {
    if (reset) {
      publications.value = []
      currentIndex.value = 0
    }

    if (currentIndex.value >= publicationIds.value.length) {
      hasMore.value = false
      return
    }

    isLoadingMore.value = true

    const end = Math.min(currentIndex.value + batchSize, publicationIds.value.length)
    const ids = publicationIds.value.slice(currentIndex.value, end)
    const results = await Promise.all(ids.map(fetchById))

    publications.value = [
      ...publications.value,
      ...results.filter((p): p is Publication => p !== null),
    ]
    currentIndex.value = end
    hasMore.value = currentIndex.value < publicationIds.value.length
    isLoadingMore.value = false
  }

  // Actions
  const loadFromChannel = async (channelPublications: (string | any)[]) => {
    loading.value = true
    publicationIds.value = channelPublications
      .map(p => (typeof p === 'string' ? p : p?.['@id'] || ''))
      .filter(Boolean)
    await loadBatch(true)
    loading.value = false
  }

  const loadMore = async () => {
    if (canLoadMore.value) await loadBatch()
  }

  const create = async (payload: Partial<Publication>, files?: File[]) => {
    try {
      const pub = await PublicationService.create($api, payload)
      if (!pub) return null

      if (files?.length && pub['@id']) {
        await Promise.all(
          files.map(file => MediaService.upload($api, file, pub['@id'])),
        )
        const refreshed = await PublicationService.getByIri($api, pub['@id'])
        if (refreshed) {
          publications.value.push(refreshed)
          return refreshed
        }
      }

      publications.value.push(pub)
      return pub
    } catch (err: any) {
      error.value = err.message || 'Erreur creation'
      return null
    }
  }

  const update = async (iri: string, payload: Partial<Publication>) => {
    const id = iri.split('/').pop()!
    try {
      const updated = await PublicationService.update($api, id, payload)
      if (!updated) return null
      const index = publications.value.findIndex(p => p['@id'] === iri)
      if (index !== -1) publications.value[index] = { ...publications.value[index], ...updated }
      return updated
    } catch (err: any) {
      error.value = err.message || 'Erreur modification'
      return null
    }
  }

  const remove = async (iri: string) => {
    const id = iri.split('/').pop()!
    try {
      await PublicationService.delete($api, id)
      publications.value = publications.value.filter(p => p['@id'] !== iri)
      return true
    } catch (err: any) {
      error.value = err.message || 'Erreur suppression'
      return false
    }
  }

  const toggleReaction = async (publicationIri: string, type: ReactionType) => {
    const pub = publications.value.find(p => p['@id'] === publicationIri)
    if (!pub) return
    if (!pub.reactions) pub.reactions = []

    if (pub.reactions.length > 0) {
      const last = pub.reactions[pub.reactions.length - 1]!
      const iri = typeof last === 'string' ? last : last['@id']
      if (iri) {
        try {
          const id = iri.split('/').pop()!
          await ReactionService.delete($api, id)
          pub.reactions.pop()
        } catch { /* ignore */ }
      }
    } else {
      try {
        const reaction = await ReactionService.create($api, { type, publication: publicationIri })
        if (reaction) pub.reactions.push(reaction)
      } catch (err: any) {
        error.value = err.message || 'Erreur reaction'
      }
    }
  }

  return {
    publications,
    loading,
    error,
    hasMore,
    isLoadingMore,
    canLoadMore,
    searchQuery,
    filteredPublications,
    loadFromChannel,
    loadMore,
    create,
    update,
    remove,
    toggleReaction,
  }
})
