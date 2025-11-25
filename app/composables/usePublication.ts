import { ref, computed } from 'vue';
import type { Publication } from '~/types/channel';
import {
  getAllPublications as fetchPublicationsAPI,
  getPublicationById as fetchPublicationByIdAPI,
  createPublication as createPublicationAPI,
  updatePublication as updatePublicationAPI,
  deletePublication as deletePublicationAPI,
  loading as serviceLoading,
  error as serviceError,
} from '~/services/PublicationService';

export const usePublication = () => {
  const publications = ref<Publication[]>([]);
  const currentPublication = ref<Publication | null>(null);
  const loading = serviceLoading;
  const error = serviceError;

  const publicationIds = ref<string[]>([]);
  const currentIndex = ref(0);
  const batchSize = ref(5);
  const hasMore = ref(false);
  const isLoadingMore = ref(false);

  const loadPublicationsByIds = async (ids: string[], reset = false) => {
    if (reset) {
      publications.value = [];
      publicationIds.value = ids;
      currentIndex.value = 0;
    }

    if (currentIndex.value >= publicationIds.value.length) {
      hasMore.value = false;
      return;
    }

    isLoadingMore.value = true;

    const endIndex = Math.min(
      currentIndex.value + batchSize.value,
      publicationIds.value.length
    );
    const idsToFetch = publicationIds.value.slice(currentIndex.value, endIndex);

    const fetchedPublications = await Promise.all(
      idsToFetch.map(id => fetchPublicationByIdAPI(id))
    );

    const validPublications = fetchedPublications.filter(
      (pub): pub is Publication => pub !== null
    );

    publications.value = [...publications.value, ...validPublications];
    currentIndex.value = endIndex;
    hasMore.value = currentIndex.value < publicationIds.value.length;

    console.log(publications.value);
    
    isLoadingMore.value = false;
  };

  const getPublicationsFromChannel = async (channelPublications: string[]) => {
    const reversedIds = [...channelPublications].reverse();
    await loadPublicationsByIds(reversedIds, true);
  };

  const loadMore = async () => {
    if (!isLoadingMore.value && hasMore.value) {
      await loadPublicationsByIds(publicationIds.value);
    }
  };

  const refresh = async () => {
    if (publicationIds.value.length > 0) {
      await loadPublicationsByIds(publicationIds.value, true);
    }
  };

  const getPublicationById = async (id: string) => {
    const publication = await fetchPublicationByIdAPI(id);
    if (publication) {
      currentPublication.value = publication;
    }
    return publication;
  };

  const createPublication = async (payload: Partial<Publication>) => {
    const newPublication = await createPublicationAPI(payload);
    if (newPublication) {
      publications.value.unshift(newPublication);
      totalPublications.value += 1;
    }
    return newPublication;
  };

  const updatePublication = async (id: string, payload: Partial<Publication>) => {
    const updated = await updatePublicationAPI(id, payload);
    if (updated) {
      const index = publications.value.findIndex(p => p['@id'] === id);
      if (index !== -1) {
        publications.value[index] = updated;
      }
      if (currentPublication.value?.['@id'] === id) {
        currentPublication.value = updated;
      }
    }
    return updated;
  };

  const deletePublication = async (id: string) => {
    const success = await deletePublicationAPI(id);
    if (success) {
      publications.value = publications.value.filter(p => p['@id'] !== id);
      if (currentPublication.value?.['@id'] === id) {
        currentPublication.value = null;
      }
    }
    return success;
  };

  const canLoadMore = computed(() => hasMore.value && !isLoadingMore.value && !loading.value);

  return {
    publications,
    currentPublication,
    loading,
    error,
    isLoadingMore,
    hasMore,
    canLoadMore,
    getPublicationsFromChannel,
    loadMore,
    refresh,
    getPublicationById,
    createPublication,
    updatePublication,
    deletePublication,
  };
};
