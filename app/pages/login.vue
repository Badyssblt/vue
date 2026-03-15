<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: 'empty' })

const authStore = useAuthStore()
const form = reactive({ email: '', password: '' })

const handleLogin = async () => {
  const success = await authStore.login({ email: form.email, password: form.password })
  if (success) navigateTo('/')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md glass-panel rounded-2xl p-8">
      <h1 data-testid="login-title" class="text-2xl font-semibold text-foreground text-center mb-2">Content de te revoir !</h1>
      <p class="text-muted-foreground text-center mb-6">Connecte-toi pour continuer</p>

      <form @submit.prevent="handleLogin" class="space-y-4" data-testid="login-form">
        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Email <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.email" type="email" required data-testid="login-email" class="bg-background/50 border-border/50 h-10" />
        </div>

        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Mot de passe <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.password" type="password" required data-testid="login-password" class="bg-background/50 border-border/50 h-10" />
        </div>

        <div v-if="authStore.error" data-testid="login-error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {{ authStore.error }}
        </div>

        <Button type="submit" :disabled="authStore.loading" data-testid="login-submit" class="w-full h-11">
          {{ authStore.loading ? 'Connexion...' : 'Se connecter' }}
        </Button>

        <p class="text-sm text-muted-foreground">
          Pas encore de compte ?
          <NuxtLink to="/register" data-testid="login-register-link" class="text-primary hover:underline">S'inscrire</NuxtLink>
        </p>
      </form>
    </div>
  </div>
</template>
