<template>
<div class="border-r w-72 pr-4 min-h-screen p-2">
    <div class="flex gap-2">
        <CommonThemeSelector/>
        <Input placeholder="Rechercher une conversation"/>
    </div>

    <div class="mt-4">
        <div class="flex items-center gap-4 mb-2">
            <p class="font-medium">Channels</p>
            <Button size="sm" variant="outline"><Plus/>Créer un channel</Button>
        </div>
        <div class="flex flex-col gap-1" v-if="channels">
            <ChannelListCard v-for="channel in channels" :key="channel.id" :channel="channel"/>
        </div>
    </div>
</div>
</template>

<script setup>
import { ChannelListCard } from '../features/channel';
import Input from '@/components/ui/input/Input.vue';
import { Plus } from 'lucide-vue-next';
import {useChannels} from "~/composables/useChannels.ts";

const { channels, getChannels } = useChannels()

getChannels()

</script>