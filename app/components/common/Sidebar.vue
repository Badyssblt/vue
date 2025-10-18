<template>
<div class="border-r w-72 pr-4 min-h-screen p-2">
    <Input placeholder="Rechercher une conversation"/>

    <div class="mt-4">
        <p class="text-sm font-medium">Channels</p>
        <div class="flex flex-col gap-1">
            <ChannelListCard :channel="{name: 'test', slug: 'test1'}"/>
            <ChannelListCard :channel="{name: 'test', slug: 'test2'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
            <ChannelListCard :channel="{name: 'test'}"/>
        </div>
    </div>
</div>
</template>

<script setup>
import { ChannelListCard } from '../features/channel';
import Input from '@/components/ui/input/Input.vue';
</script>