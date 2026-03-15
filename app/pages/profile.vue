<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ArrowLeft, LogOut } from 'lucide-vue-next'
import ThemeSelector from '~/components/common/ThemeSelector.vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: 'empty' })

const router = useRouter()
const authStore = useAuthStore()

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

const handleLogout = async () => {
  authStore.logout()
  await router.push('/login')
}

onMounted(() => authStore.checkAuth())
</script>

<template>
  <div class="min-h-screen">
    <!-- Header -->
    <header class="h-12 px-4 flex items-center gap-4 glass-panel rounded-none border-l-0 border-r-0 border-t-0">
      <button @click="router.back()" class="p-2 text-muted-foreground hover:text-foreground rounded-lg glass-hover">
        <ArrowLeft class="w-5 h-5" />
      </button>
      <h1 class="font-semibold">Mon compte</h1>
      <div class="ml-auto">
        <ThemeSelector />
      </div>
    </header>

    <div class="max-w-2xl mx-auto p-6">
      <!-- Profile Card -->
      <div class="glass-panel rounded-2xl overflow-hidden mb-6">
        <div class="h-24 bg-gradient-to-r from-primary/60 to-accent/40" />
        <div class="px-4 pb-4 -mt-12">
          <Avatar class="w-20 h-20 border-4 border-background">
            <AvatarImage :src="authStore.user?.avatar ?? ''" />
            <AvatarFallback class="bg-primary text-primary-foreground text-xl">
              {{ getInitials(authStore.user?.displayName || 'U') }}
            </AvatarFallback>
          </Avatar>
          <h2 data-testid="profile-name" class="text-xl font-bold mt-2">{{ authStore.user?.displayName }}</h2>
          <p data-testid="profile-email" class="text-muted-foreground">{{ authStore.user?.email }}</p>
        </div>
      </div>

      <!-- Logout -->
      <Button @click="handleLogout" variant="destructive" data-testid="profile-logout" class="w-full">
        <LogOut class="w-4 h-4 mr-2" />
        Se deconnecter
      </Button>
    </div>
  </div>
</template>
