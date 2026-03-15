<template>
  <div v-if="media.length" class="flex flex-wrap gap-2 mt-2">
    <a
      v-for="item in media"
      :key="item['@id']"
      :href="getMediaUrl(item.path)"
      target="_blank"
      class="block rounded-lg overflow-hidden border border-border/50 hover:border-primary/30 transition-colors"
    >
      <img
        v-if="isImage(item.mimeType)"
        :src="getMediaUrl(item.path)"
        :alt="item.originalName"
        class="max-h-48 max-w-xs object-cover"
      />
      <div v-else class="flex items-center gap-2 px-3 py-2 bg-muted/50">
        <FileIcon class="w-4 h-4 text-muted-foreground flex-shrink-0" />
        <span class="text-sm truncate max-w-[200px]">{{ item.originalName }}</span>
      </div>
    </a>
  </div>
</template>

<script setup lang="ts">
import { File as FileIcon } from 'lucide-vue-next'
import type { Media } from '~/types/channel'

defineProps<{
  media: Media[]
}>()

const config = useRuntimeConfig()
const baseUrl = config.public.API_URL as string

const getMediaUrl = (path: string) => {
  if (path.startsWith('http')) return path
  if (path.startsWith('/')) return `${baseUrl}${path}`
  return `${baseUrl}/uploads/ws-b/${path}`
}

const isImage = (mimeType?: string) =>
  mimeType?.startsWith('image/')
</script>
