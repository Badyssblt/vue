<template>
  <NuxtLink
    :to="'/channel/' + channel.slug"
    :class="cn(
      'flex items-center gap-3 px-3 py-2 rounded-lg glass-hover border border-transparent',
      active && 'glass-active'
    )"
  >
    <div class="flex items-center justify-center h-8 w-8 rounded-md bg-primary/10 text-primary">
      <Hash class="h-4 w-4" />
    </div>
    <div class="flex-1 min-w-0">
      <p class="text-sm font-medium truncate">{{ channel.name }}</p>
      <p v-if="channel.description" class="text-xs text-muted-foreground truncate">
        {{ channel.description }}
      </p>
    </div>
    <span
      v-if="channel.publications?.length"
      class="text-xs text-muted-foreground"
    >
      {{ channel.publications.length }}
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import { Hash } from 'lucide-vue-next'
import { cn } from '@/lib/utils'
import type { Channel } from '~/types/channel'

defineProps<{
  channel: Channel
  active?: boolean
}>()
</script>
