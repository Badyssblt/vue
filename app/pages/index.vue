<template>
  <div class="flex flex-col h-full">
    <!-- Header -->
    <header class="h-12 px-4 flex items-center border-b border-[var(--glass-border)] glass-panel rounded-none flex-shrink-0">
      <Hash class="w-5 h-5 text-muted-foreground mr-2" />
      <h1 class="font-semibold">Accueil</h1>
    </header>

    <!-- Content -->
    <div class="flex-1 overflow-y-auto p-6">
      <div class="max-w-3xl mx-auto">
        <!-- Welcome -->
        <div class="text-center mb-8">
          <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center">
            <MessageSquare class="w-10 h-10 text-primary-foreground" />
          </div>
          <h2 data-testid="home-welcome" class="text-2xl font-bold mb-2">
            Bienvenue{{ authStore.user?.displayName ? `, ${authStore.user.displayName}` : '' }} !
          </h2>
          <p class="text-muted-foreground">
            Selectionnez un channel pour commencer a discuter
          </p>
        </div>

        <!-- Channels Grid -->
        <div class="mb-8">
          <h3 class="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
            Channels disponibles
          </h3>
          <div data-testid="home-channel-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NuxtLink
              v-for="channel in channelStore.channels"
              :key="channel.id"
              :to="`/channel/${channel.slug}`"
              data-testid="home-channel-card"
              class="flex items-center gap-3 p-3 glass-panel rounded-xl glass-hover border border-transparent"
            >
              <div class="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold">
                {{ channel.name.slice(0, 2).toUpperCase() }}
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-medium truncate"># {{ channel.name }}</p>
                <p class="text-sm text-muted-foreground">
                  {{ channel.publications?.length || 0 }} publications
                </p>
              </div>
            </NuxtLink>
          </div>

          <div v-if="!channelStore.channels?.length" class="text-center py-8 text-muted-foreground">
            Aucun channel disponible
          </div>
        </div>

        <!-- Login prompt if not authenticated -->
        <div v-if="!authStore.user" data-testid="home-login-prompt" class="glass-panel rounded-xl p-6 text-center">
          <p class="text-muted-foreground mb-4">Connectez-vous pour publier des messages</p>
          <div class="flex justify-center gap-3">
            <NuxtLink
              to="/login"
              class="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Se connecter
            </NuxtLink>
            <NuxtLink
              to="/register"
              class="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
            >
              S'inscrire
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Hash, MessageSquare } from 'lucide-vue-next'
import { useChannelStore } from '~/stores/channels'
import { useAuthStore } from '~/stores/auth'

const channelStore = useChannelStore()
const authStore = useAuthStore()
</script>
