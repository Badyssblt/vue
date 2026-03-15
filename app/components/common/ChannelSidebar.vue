<template>
  <aside class="w-60 flex flex-col glass-panel rounded-none border-t-0 border-b-0 border-l-0 flex-shrink-0 h-full">
    <!-- Header -->
    <div class="h-12 px-4 flex items-center border-b border-[var(--glass-border)] font-semibold">
      SocialApp
    </div>

    <!-- Search -->
    <div class="px-2 pt-2">
      <SearchInput
        v-model="channelStore.searchQuery"
        placeholder="Rechercher un channel..."
      />
    </div>

    <!-- Channel list -->
    <div class="flex-1 overflow-y-auto p-2 space-y-0.5">
      <p class="text-xs font-semibold text-muted-foreground uppercase tracking-wide px-2 py-2">
        Channels
      </p>
      <ChannelListCard
        v-for="channel in channelStore.filteredChannels"
        :key="channel.id"
        :channel="channel"
        :active="route.params.slug === channel.slug"
      />
      <div
        v-if="channelStore.searchQuery && !channelStore.filteredChannels.length"
        class="text-xs text-muted-foreground text-center py-4"
      >
        Aucun channel trouve
      </div>
      <button
        @click="$emit('createChannel')"
        class="flex items-center gap-3 px-3 py-2 rounded-lg glass-hover border border-transparent w-full text-muted-foreground hover:text-foreground"
      >
        <Plus class="h-4 w-4" />
        <span class="text-sm">Ajouter un channel</span>
      </button>
    </div>

    <!-- User bar -->
    <div class="p-2 border-t border-[var(--glass-border)]">
      <div v-if="authStore.user" class="flex items-center gap-2 px-2 py-1.5 rounded-lg glass-hover">
        <NuxtLink to="/profile" class="flex items-center gap-2 flex-1 min-w-0">
          <Avatar class="w-8 h-8 flex-shrink-0">
            <AvatarImage :src="authStore.user.avatar ?? ''" />
            <AvatarFallback class="bg-primary text-primary-foreground text-xs">
              {{ (authStore.user.displayName || 'U').slice(0, 2).toUpperCase() }}
            </AvatarFallback>
          </Avatar>
          <span class="text-sm font-medium truncate">{{ authStore.user.displayName }}</span>
        </NuxtLink>
        <ThemeSelector />
      </div>
      <div v-else class="flex items-center gap-2 px-2 py-1.5">
        <NuxtLink to="/login" class="text-sm text-primary hover:underline">Se connecter</NuxtLink>
        <ThemeSelector />
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ChannelListCard } from '~/components/features/channel'
import ThemeSelector from '~/components/common/ThemeSelector.vue'
import SearchInput from '~/components/common/SearchInput.vue'
import { useChannelStore } from '~/stores/channels'
import { useAuthStore } from '~/stores/auth'

defineEmits<{ createChannel: [] }>()

const route = useRoute()
const channelStore = useChannelStore()
const authStore = useAuthStore()
</script>
