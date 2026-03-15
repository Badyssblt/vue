<template>
  <div class="relative min-h-screen">
    <AnimatedBackground />
    <slot />
  </div>
</template>

<script setup lang="ts">
import AnimatedBackground from '~/components/common/AnimatedBackground.vue'
</script>
