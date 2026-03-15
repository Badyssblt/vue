<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-[400px] glass-panel border-[var(--glass-border)]">
      <DialogHeader>
        <DialogTitle>Creer un channel</DialogTitle>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Nom du channel
          </label>
          <div class="relative">
            <Hash class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              v-model="form.name"
              placeholder="nouveau-channel"
              required
              class="pl-9 bg-background/50 border-border/50"
            />
          </div>
        </div>

        <div>
          <label class="text-xs font-semibold text-muted-foreground uppercase tracking-wide block mb-2">
            Description (optionnel)
          </label>
          <Input
            v-model="form.description"
            placeholder="De quoi parle ce channel ?"
            class="bg-background/50 border-border/50"
          />
        </div>

        <DialogFooter>
          <Button type="button" variant="ghost" @click="isOpen = false">
            Annuler
          </Button>
          <Button type="submit" :disabled="!form.name.trim() || loading">
            Creer
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

<script setup lang="ts">
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Hash } from 'lucide-vue-next'
import { useChannelStore } from '~/stores/channels'

const emit = defineEmits<{ created: [] }>()
const isOpen = defineModel<boolean>('open', { default: false })

const channelStore = useChannelStore()
const loading = computed(() => channelStore.loading)

const form = reactive({
  name: '',
  description: '',
})

const handleSubmit = async () => {
  if (!form.name.trim()) return

  await channelStore.create({
    name: form.name,
    slug: form.name.toLowerCase().replace(/\s+/g, '-'),
    description: form.description || undefined,
  })

  form.name = ''
  form.description = ''
  isOpen.value = false
  emit('created')
}

watch(isOpen, (v) => {
  if (!v) {
    form.name = ''
    form.description = ''
  }
})
</script>
