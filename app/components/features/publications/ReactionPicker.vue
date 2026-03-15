<template>
  <button
    class="p-1.5 rounded glass-hover"
    title="Liker"
    @click="$emit('react', 'like')"
  >
    <Heart class="w-4 h-4 text-muted-foreground" />
  </button>
</template>

<script setup lang="ts">
import { Heart } from 'lucide-vue-next'
import type { ReactionType } from '~/types/channel'

defineEmits<{ react: [type: ReactionType] }>()
</script>
