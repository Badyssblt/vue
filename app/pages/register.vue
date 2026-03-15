<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: 'empty' })

const authStore = useAuthStore()
const form = reactive({ email: '', displayName: '', password: '', codeInscription: '' })

const handleRegister = async () => {
  const success = await authStore.register(form)
  if (success) navigateTo('/')
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center p-4">
    <div class="w-full max-w-md glass-panel rounded-2xl p-8">
      <h1 data-testid="register-title" class="text-2xl font-semibold text-foreground text-center mb-6">Creer un compte</h1>

      <form @submit.prevent="handleRegister" class="space-y-4" data-testid="register-form">
        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Email <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.email" type="email" required data-testid="register-email" class="bg-background/50 border-border/50 h-10" />
        </div>

        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Nom d'affichage <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.displayName" type="text" required data-testid="register-displayname" class="bg-background/50 border-border/50 h-10" />
        </div>

        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Mot de passe <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.password" type="password" required data-testid="register-password" class="bg-background/50 border-border/50 h-10" />
        </div>

        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Code d'inscription <span class="text-destructive">*</span>
          </label>
          <Input v-model="form.codeInscription" type="text" required placeholder="CODE-XXXX" data-testid="register-code" class="bg-background/50 border-border/50 h-10" />
          <p class="text-xs text-muted-foreground mt-1">Le code fourni par votre etablissement</p>
        </div>

        <div v-if="authStore.error" data-testid="register-error" class="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {{ authStore.error }}
        </div>

        <Button type="submit" :disabled="authStore.loading" data-testid="register-submit" class="w-full h-11">
          {{ authStore.loading ? 'Inscription...' : 'Continuer' }}
        </Button>

        <p class="text-sm text-muted-foreground">
          <NuxtLink to="/login" data-testid="register-login-link" class="text-primary hover:underline">Tu as deja un compte ?</NuxtLink>
        </p>
      </form>
    </div>
  </div>
</template>
