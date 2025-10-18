import ApiService from './ApiService';
import type { Channel } from '~/types/channel';
import { ref } from 'vue';

const api = ApiService();

export const loading = ref(false);
export const error = ref<string | null>(null);

export const getChannels = async (): Promise<Channel[] | null> => {
  loading.value = true;
  error.value = null;
  try {
    return await api.get<Channel[]>('/list');
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const getChannelById = async (id: number): Promise<Channel | null> => {
  loading.value = true;
  error.value = null;
  try {
    return await api.get<Channel>(`/${id}`);
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const createChannel = async (payload: Omit<Channel, 'id'>): Promise<Channel | null> => {
  loading.value = true;
  error.value = null;
  try {
    return await api.post<Channel>('/create', payload);
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const updateChannel = async (id: number, payload: Partial<Channel>): Promise<Channel | null> => {
  loading.value = true;
  error.value = null;
  try {
    return await api.put<Channel>(`/update/${id}`, payload);
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const deleteChannel = async (id: number): Promise<boolean> => {
  loading.value = true;
  error.value = null;
  try {
    const res = await api.delete<{ success: boolean }>(`/delete/${id}`);
    return res.success;
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return false;
  } finally {
    loading.value = false;
  }
};
