import { ref } from 'vue';
import type { Channel } from '~/types/channel';
import {
  getChannels as fetchChannelsAPI,
  getChannelById as fetchChannelByIdAPI,
  createChannel as createChannelAPI,
  updateChannel as updateChannelAPI,
  deleteChannel as deleteChannelAPI,
  loading as serviceLoading,
  error as serviceError,
} from '~/services/ChannelService';

export function useChannels() {
  const channels = ref<Channel[]>([]);
  const currentChannel = ref<Channel | null>(null);
  const loading = serviceLoading;
  const error = serviceError;

  const getChannels = async () => {
    const data = await fetchChannelsAPI();
    if (data) channels.value = data;
  };

  const getChannelById = async (id: number) => {
    currentChannel.value = await fetchChannelByIdAPI(id);
  };

  const createChannel = async (payload: Omit<Channel, 'id'>) => {
    const newChannel = await createChannelAPI(payload);
    if (newChannel) channels.value.push(newChannel);
  };

  const updateChannel = async (id: number, payload: Partial<Channel>) => {
    const updated = await updateChannelAPI(id, payload);
    if (updated) {
      const index = channels.value.findIndex(c => c.id === id);
      if (index !== -1) channels.value[index] = updated;
      if (currentChannel.value?.id === id) currentChannel.value = updated;
    }
  };

  const deleteChannel = async (id: number) => {
    const success = await deleteChannelAPI(id);
    if (success) {
      channels.value = channels.value.filter(c => c.id !== id);
      if (currentChannel.value?.id === id) currentChannel.value = null;
    }
  };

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
  };
}
