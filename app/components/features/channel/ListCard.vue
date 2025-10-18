<template>
    <NuxtLink :to="'/channel/' + channel.slug" class="border rounded p-2">
        <p>{{  channel.name  }}</p>
    </NuxtLink>
</template> 

<script setup lang="ts">
import  { type Channel } from '~/types/channel';

const props = defineProps<{
    channel: Channel
}>();
</script>