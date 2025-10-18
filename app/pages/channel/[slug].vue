<template>
    <div>
        <Publication v-for="publication in publications" :publication="publication"/>
    </div>
</template>

<script setup lang="ts">
import Publication from '@/components/features/publications/Publication.vue';
import type { Media, Reaction } from '~/types/channel';

const slug = useRoute().params.slug as string;

const channel: Channel = {
    id: '1',
    name: 'Tech News',
    slug: 'tech-news'
};

// Membres
const members: Member[] = [
    { displayName: 'Alice', email: 'alice@example.com', avatar: '/avatars/alice.png', createdAt: new Date('2024-01-10') },
    { displayName: 'Bob', email: 'bob@example.com', avatar: '/avatars/bob.png', createdAt: new Date('2024-02-15') },
    { displayName: 'Charlie', email: 'charlie@example.com', avatar: '/avatars/charlie.png', createdAt: new Date('2024-03-20') },
];

// Publications
const publications = ref<Publication[]>([
    {
        channel,
        auteur: members[0],
        titre: 'Nouvelle IA révolutionnaire',
        body: 'Une nouvelle IA vient de voir le jour et promet de changer le monde.',
        createdAt: new Date('2025-01-01'),
        updatedAt: new Date('2025-01-01')
    },
    {
        channel,
        auteur: members[1],
        titre: 'Les tendances tech 2025',
        body: 'Voici les tendances technologiques à suivre cette année.',
        createdAt: new Date('2025-02-01'),
        updatedAt: new Date('2025-02-02')
    }
]);

// Commentaires
const comments: Comment[] = [
    {
        auteur: members[2],
        publication: publications.value[0],
        body: 'Incroyable, hâte de voir ça en action !',
        createdAt: new Date('2025-01-02'),
        updatedAt: new Date('2025-01-02')
    },
    {
        auteur: members[0],
        publication: publications.value[1],
        body: 'Merci pour le partage !',
        createdAt: new Date('2025-02-03'),
        updatedAt: new Date('2025-02-03')
    }
];

// Réactions
const reactions: Reaction[] = [
    { type: 'like', auteur: members[1], publication: publications.value[0], createdAt: new Date('2025-01-03') },
    { type: 'love', auteur: members[2], comment: comments[0], createdAt: new Date('2025-01-03') }
];

// Medias
const medias: Media[] = [
    { owner: members[0], originalName: 'ia.png', path: '/media/ia.png', createdAt: new Date('2025-01-01'), publication: publications.value[0] },
    { owner: members[1], originalName: 'trends.pdf', path: '/media/trends.pdf', createdAt: new Date('2025-02-01'), publication: publications.value[1] }
];
</script>