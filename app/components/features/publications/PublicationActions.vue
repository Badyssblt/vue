<template>
  <div class="flex items-center gap-0.5">
    <button
      class="p-1.5 rounded glass-hover text-muted-foreground hover:text-foreground"
      title="Modifier"
      @click="$emit('edit')"
    >
      <Pencil class="w-3.5 h-3.5" />
    </button>
    <button
      class="p-1.5 rounded glass-hover text-muted-foreground hover:text-destructive"
      title="Supprimer"
      @click="$emit('delete')"
    >
      <Trash2 class="w-3.5 h-3.5" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Pencil, Trash2 } from 'lucide-vue-next'

defineEmits<{
  edit: []
  delete: []
}>()
</script>
