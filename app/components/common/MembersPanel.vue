<template>
  <aside class="w-60 flex flex-col glass-panel rounded-none border-t-0 border-b-0 border-r-0 flex-shrink-0 h-full">
    <!-- Header -->
    <div class="h-12 px-4 flex items-center border-b border-[var(--glass-border)] font-semibold text-sm">
      Membres — {{ members.length }}
    </div>

    <!-- Members list -->
    <div class="flex-1 overflow-y-auto p-2">
      <div
        v-for="member in members"
        :key="member.email"
        class="flex items-center gap-2 px-2 py-1.5 rounded-lg glass-hover"
      >
        <Avatar class="w-8 h-8 flex-shrink-0">
          <AvatarImage :src="member.avatar ?? ''" />
          <AvatarFallback class="bg-primary text-primary-foreground text-xs">
            {{ (member.displayName || 'U').slice(0, 2).toUpperCase() }}
          </AvatarFallback>
        </Avatar>
        <span class="text-sm truncate">{{ member.displayName }}</span>
      </div>

      <div v-if="!members.length" class="text-center py-6 text-muted-foreground text-sm">
        Aucun membre
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { usePublicationStore } from '~/stores/publications'
import type { Member } from '~/types/channel'

const pubStore = usePublicationStore()

const members = computed(() => {
  const seen = new Map<string, Member>()
  for (const pub of pubStore.publications) {
    if (pub.author && !seen.has(pub.author.email)) {
      seen.set(pub.author.email, pub.author)
    }
  }
  return Array.from(seen.values())
})
</script>
