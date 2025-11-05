<template>
<div class="border-r w-72 pr-4 min-h-screen p-2">
    <Input placeholder="Rechercher une conversation"/>

    <div class="mt-4">
        <p class="text-sm font-medium">Channels</p>
        <div class="flex flex-col gap-1" v-if="channels">
            <ChannelListCard v-for="channel in channels.member" :channel="channel"/>

        </div>
    </div>
</div>
</template>

<script setup>
import { ChannelListCard } from '../features/channel';
import Input from '@/components/ui/input/Input.vue';
import {useChannels} from "~/composables/useChannels.ts";

const { channels, getChannels } = useChannels()

getChannels()

</script>