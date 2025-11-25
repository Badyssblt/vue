// composables/useChannels.ts
import { ref } from 'vue'
import type { Channel } from '~/types/channel'
import {
  getChannels as fetchChannelsAPI,
  getChannelById as fetchChannelByIdAPI,
  createChannel as createChannelAPI,
  updateChannel as updateChannelAPI,
  deleteChannel as deleteChannelAPI,
  loading as serviceLoading,
  error as serviceError,
} from '~/services/ChannelService'
import { usePublication } from './usePublication'

export const useChannels = () => {
  const channels = useState<Channel[]>('channels-list', () => [])
  const currentChannel = useState<Channel | null>('current-channel', () => null)
  const loading = serviceLoading
  const error = serviceError


  const getChannels = async () => {
    const { data } = await useAsyncData(
      'channels',
      () => fetchChannelsAPI()
    )
    channels.value = data.value["member"]
    
  }

  const getChannelById = async (id: number) => {
    const { data: channelData, error: channelError } = await useAsyncData(
        `channel-${id}`,
        () => fetchChannelByIdAPI(id)
    )

    if (channelData.value) {
      currentChannel.value = channelData.value

      // Charger automatiquement les 5 dernières publications du channel
      if (channelData.value.publications && channelData.value.publications.length > 0) {
        const { getPublicationsFromChannel } = usePublication()
        await getPublicationsFromChannel(channelData.value.publications)
      }
    }
    if (channelError.value) error.value = channelError.value.message
  }

  const createChannel = async (payload: Omit<Channel, 'id'>) => {
    const newChannel = await createChannelAPI(payload)
    if (newChannel) channels.value.push(newChannel)
  }

  const updateChannel = async (id: number, payload: Partial<Channel>) => {
    const updated = await updateChannelAPI(id, payload)
    if (updated) {
      const index = channels.value.findIndex(c => c.id === id)
      if (index !== -1) channels.value[index] = updated
      if (currentChannel.value?.id === id) currentChannel.value = updated
    }
  }

  const deleteChannel = async (id: number) => {
    const success = await deleteChannelAPI(id)
    if (success) {
      channels.value = channels.value.filter(c => c.id !== id)
      if (currentChannel.value?.id === id) currentChannel.value = null
    }
  }

  return {
    channels,
    currentChannel,
    loading,
    error,
    getChannels,
    getChannelById,
    createChannel,
    updateChannel,
    deleteChannel,
  }
}
