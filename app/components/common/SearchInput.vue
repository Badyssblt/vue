<template>
  <div class="relative">
    <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
    <input
      :value="modelValue"
      type="text"
      :placeholder="placeholder"
      class="w-full pl-8 pr-8 py-1.5 text-sm rounded-lg bg-background/50 border border-border/50 outline-none focus:border-primary/50 transition-colors placeholder-muted-foreground"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <button
      v-if="modelValue"
      class="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
      @click="$emit('update:modelValue', '')"
    >
      <X class="w-3.5 h-3.5" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Search, X } from 'lucide-vue-next'

defineProps<{
  modelValue: string
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
