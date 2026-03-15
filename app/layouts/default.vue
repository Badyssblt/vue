<template>
  <div class="relative h-screen overflow-hidden">
    <AnimatedBackground />

    <div class="relative flex h-full">
      <!-- Channel Sidebar -->
      <ChannelSidebar @create-channel="showCreateChannel = true" />

      <!-- Main Content -->
      <main class="flex-1 overflow-hidden">
        <slot />
      </main>
    </div>

    <!-- Create Channel Dialog -->
    <CreateChannelDialog v-model:open="showCreateChannel" />
  </div>
</template>

<script setup lang="ts">
import AnimatedBackground from '~/components/common/AnimatedBackground.vue'
import ChannelSidebar from '~/components/common/ChannelSidebar.vue'
import { CreateChannelDialog } from '~/components/features/channel'
import { useChannelStore } from '~/stores/channels'
import { useAuthStore } from '~/stores/auth'

const channelStore = useChannelStore()
const authStore = useAuthStore()
const showCreateChannel = ref(false)

onMounted(async () => {
  await channelStore.fetchAll()
  await authStore.checkAuth()
})
</script>
