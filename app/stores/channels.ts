import { defineStore } from 'pinia'
import type { Channel } from '~/types/channel'
import { ChannelService } from '~/services/ChannelService'
import { usePublicationStore } from './publications'

export const useChannelStore = defineStore('channels', () => {
  const { $api } = useNuxtApp()

  // State
  const channels = ref<Channel[]>([])
  const currentChannel = ref<Channel | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const searchQuery = ref('')

  // Getters
  const filteredChannels = computed(() => {
    if (!searchQuery.value) return channels.value
    const q = searchQuery.value.toLowerCase()
    return channels.value.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.description?.toLowerCase().includes(q),
    )
  })

  // Actions
  const fetchAll = async () => {
    if (channels.value.length > 0) return
    loading.value = true
    try {
      const data = await ChannelService.getAll($api)
      channels.value = data['hydra:member'] || data['member'] || data
    } catch (err: any) {
      error.value = err.message || 'Erreur chargement channels'
    } finally {
      loading.value = false
    }
  }

  const refresh = async () => {
    channels.value = []
    await fetchAll()
  }

  const fetchBySlug = async (slug: string | number) => {
    loading.value = true
    try {
      const data = await ChannelService.getBySlug($api, slug)
      if (data) {
        currentChannel.value = data
        if (data.publications?.length) {
          const pubStore = usePublicationStore()
          await pubStore.loadFromChannel(data.publications)
        }
      }
    } catch (err: any) {
      error.value = err.message || 'Erreur chargement channel'
    } finally {
      loading.value = false
    }
  }

  const create = async (payload: Omit<Channel, 'id'>) => {
    try {
      const channel = await ChannelService.create($api, payload)
      if (channel) channels.value = [...channels.value, channel]
      return channel
    } catch (err: any) {
      error.value = err.message || 'Erreur creation'
      return null
    }
  }

  return {
    channels,
    currentChannel,
    loading,
    error,
    searchQuery,
    filteredChannels,
    fetchAll,
    refresh,
    fetchBySlug,
    create,
  }
})
