import type { Publication } from '~/types/channel';
import { ref } from 'vue';

export const loading = ref(false);
export const error = ref<string | null>(null);

export interface GetPublicationsParams {
  page?: number;
  channelId?: string;
}

export interface HydraResponse<T> {
  'hydra:member': T[];
  'hydra:totalItems': number;
  'hydra:view'?: {
    'hydra:first'?: string;
    'hydra:last'?: string;
    'hydra:next'?: string;
    'hydra:previous'?: string;
  };
}

export const getAllPublications = async (
  params: GetPublicationsParams = {}
): Promise<HydraResponse<Publication> | null> => {
  loading.value = true;
  error.value = null;

  const { $api } = useNuxtApp();

  try {
    const { page = 1, channelId } = params;

    const queryParams: any = { page };

    if (channelId) {
      queryParams['channel'] = channelId;
    }

    const response = await $api.get<HydraResponse<Publication>>(
      '/ws-b/publication',
      {
        params: queryParams
      }
    );

    return response;
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const getPublicationById = async (iri: string): Promise<Publication | null> => {
  loading.value = true;
  error.value = null;

  const { $api } = useNuxtApp();

    
  try {
    return await $api.get<Publication>(iri);
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const createPublication = async (payload: Partial<Publication>): Promise<Publication | null> => {
  loading.value = true;
  error.value = null;

  const { $api } = useNuxtApp();

  try {
    return await $api.post<Publication>('/ws-b/publication', payload);
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const updatePublication = async (
  id: string,
  payload: Partial<Publication>
): Promise<Publication | null> => {
  loading.value = true;
  error.value = null;

  const { $api } = useNuxtApp();

  try {
    return await $api.patch<Publication>(`/ws-b/publication/${id}`, payload, {
      headers: {
        'Content-Type': 'application/merge-patch+json'
      }
    });
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return null;
  } finally {
    loading.value = false;
  }
};

export const deletePublication = async (id: string): Promise<boolean> => {
  loading.value = true;
  error.value = null;

  const { $api } = useNuxtApp();

  try {
    await $api.delete(`/ws-b/publication/${id}`);
    return true;
  } catch (err: any) {
    error.value = err.message || 'Erreur inconnue';
    return false;
  } finally {
    loading.value = false;
  }
};
