<template>
  <div class="flex items-center gap-2">
    <input
      ref="fileInput"
      type="file"
      :accept="accept"
      multiple
      class="hidden"
      @change="handleFileChange"
    />
    <button
      type="button"
      class="p-2 rounded-lg glass-hover text-muted-foreground hover:text-foreground transition-colors"
      :title="label"
      @click="fileInput?.click()"
    >
      <Paperclip class="w-5 h-5" />
    </button>

    <!-- Previews -->
    <div v-if="previews.length" class="flex gap-2 overflow-x-auto">
      <div
        v-for="(preview, i) in previews"
        :key="i"
        class="relative flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden border border-border/50"
      >
        <img
          v-if="preview.type === 'image'"
          :src="preview.url"
          :alt="preview.name"
          class="w-full h-full object-cover"
        />
        <div v-else class="w-full h-full flex items-center justify-center bg-muted">
          <FileIcon class="w-5 h-5 text-muted-foreground" />
        </div>
        <button
          type="button"
          class="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs"
          @click="$emit('remove', i)"
        >
          <X class="w-3 h-3" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Paperclip, X, File as FileIcon } from 'lucide-vue-next'

defineProps<{
  previews: { url: string; name: string; type: 'image' | 'file' }[]
  accept?: string
  label?: string
}>()

const emit = defineEmits<{
  select: [files: FileList]
  remove: [index: number]
}>()

const fileInput = ref<HTMLInputElement>()

const handleFileChange = (e: Event) => {
  const input = e.target as HTMLInputElement
  if (input.files?.length) {
    emit('select', input.files)
    input.value = ''
  }
}
</script>
