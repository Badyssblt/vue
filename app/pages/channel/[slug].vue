<template>
    <div>
        <Publication v-for="publication in publications" :publication="publication"/>
    </div>
</template>

<script setup lang="ts">
import Publication from '@/components/features/publications/Publication.vue';
import type { Media, Reaction } from '~/types/channel';
import {useChannels} from "~/composables/useChannels";

const slug = useRoute().params.slug as string;

const { getChannelById } = useChannels()

getChannelById(slug)
</script>