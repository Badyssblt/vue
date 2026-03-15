<template>
  <div class="flex h-full">
    <!-- Main content -->
    <div class="flex flex-col flex-1 min-w-0">
      <!-- Header -->
      <header class="h-12 px-4 flex items-center border-b border-[var(--glass-border)] glass-panel rounded-none flex-shrink-0">
        <Hash class="w-5 h-5 text-muted-foreground mr-2" />
        <h1 data-testid="channel-name" class="font-semibold">{{ channelStore.currentChannel?.name || 'Channel' }}</h1>
        <span v-if="channelStore.currentChannel?.description" class="ml-4 text-sm text-muted-foreground truncate">
          {{ channelStore.currentChannel.description }}
        </span>
        <div class="ml-auto flex items-center gap-2">
          <SearchInput
            v-model="pubStore.searchQuery"
            placeholder="Rechercher..."
            class="w-48"
          />
          <button
            @click="showMembers = !showMembers"
            :class="['p-2 rounded-lg glass-hover', showMembers && 'glass-active']"
            title="Afficher les membres"
            data-testid="channel-toggle-members"
          >
            <Users class="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      <!-- Messages -->
      <div ref="messagesContainer" class="flex-1 overflow-y-auto px-4 py-4">
        <!-- Welcome Message -->
        <div class="mb-6 pb-6 border-b border-[var(--glass-border)]">
          <div class="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4">
            <Hash class="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 class="text-2xl font-bold mb-1">
            Bienvenue dans #{{ channelStore.currentChannel?.name }}
          </h2>
          <p class="text-muted-foreground">
            C'est le debut du salon. {{ channelStore.currentChannel?.description }}
          </p>
        </div>

        <!-- Loading -->
        <div v-if="pubStore.loading" class="flex justify-center py-8">
          <div class="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>

        <!-- Publications -->
        <div v-else class="space-y-1">
          <Publication
            v-for="pub in pubStore.filteredPublications"
            :key="pub['@id']"
            :publication="pub"
          />

          <!-- Load more -->
          <button
            v-if="pubStore.canLoadMore"
            @click="pubStore.loadMore()"
            class="w-full py-2 text-sm text-primary hover:underline"
          >
            Charger plus de messages
          </button>

          <!-- Empty -->
          <div v-if="!pubStore.filteredPublications.length && !pubStore.loading" class="text-center py-8 text-muted-foreground">
            {{ pubStore.searchQuery ? 'Aucun resultat' : 'Aucune publication. Soyez le premier !' }}
          </div>
        </div>
      </div>

      <!-- Input -->
      <div class="px-4 pb-4 flex-shrink-0">
        <div class="glass-panel rounded-xl">
          <!-- Title input -->
          <div class="flex items-center border-b border-[var(--glass-border)]">
            <input
              v-model="newTitle"
              type="text"
              placeholder="Titre (obligatoire)"
              data-testid="channel-input-title"
              class="flex-1 py-2 px-4 bg-transparent placeholder-muted-foreground outline-none font-semibold text-sm"
            />
          </div>
          <!-- Message input + media -->
          <div class="flex items-center">
            <MediaUpload
              :previews="filePreviews"
              accept="image/*,video/*,.pdf,.doc,.docx"
              label="Joindre un fichier"
              @select="handleFilesSelected"
              @remove="removeFile"
            />
            <input
              v-model="newMessage"
              type="text"
              :placeholder="`Message dans #${channelStore.currentChannel?.name || 'channel'}`"
              data-testid="channel-input-body"
              class="flex-1 py-3 px-2 bg-transparent placeholder-muted-foreground outline-none"
              @keyup.enter="sendMessage"
            />
            <button
              @click="sendMessage"
              :disabled="!newTitle.trim() || !newMessage.trim() || sending"
              data-testid="channel-send-btn"
              class="p-3 text-primary hover:text-primary/80 disabled:opacity-30 transition-colors"
            >
              <Send class="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Members Panel -->
    <MembersPanel v-if="showMembers" />
  </div>
</template>

<script setup lang="ts">
import { Hash, Users, Send } from 'lucide-vue-next'
import { Publication } from '~/components/features/publications'
import MediaUpload from '~/components/features/publications/MediaUpload.vue'
import MembersPanel from '~/components/common/MembersPanel.vue'
import SearchInput from '~/components/common/SearchInput.vue'
import { useChannelStore } from '~/stores/channels'
import { usePublicationStore } from '~/stores/publications'

const route = useRoute()
const slug = computed(() => route.params.slug as string)

const channelStore = useChannelStore()
const pubStore = usePublicationStore()

const messagesContainer = ref<HTMLElement>()
const newTitle = ref('')
const newMessage = ref('')
const showMembers = ref(true)
const sending = ref(false)

// Media upload
const selectedFiles = ref<File[]>([])
const filePreviews = computed(() =>
  selectedFiles.value.map(file => ({
    url: file.type.startsWith('image/') ? URL.createObjectURL(file) : '',
    name: file.name,
    type: (file.type.startsWith('image/') ? 'image' : 'file') as 'image' | 'file',
  })),
)

const handleFilesSelected = (files: FileList) => {
  selectedFiles.value.push(...Array.from(files))
}

const removeFile = (index: number) => {
  selectedFiles.value.splice(index, 1)
}

const sendMessage = async () => {
  if (!newTitle.value.trim() || !newMessage.value.trim()) return

  sending.value = true
  await pubStore.create(
    {
      title: newTitle.value,
      body: newMessage.value,
      channel: channelStore.currentChannel?.['@id'],
    },
    selectedFiles.value.length ? selectedFiles.value : undefined,
  )

  newMessage.value = ''
  newTitle.value = ''
  selectedFiles.value = []
  sending.value = false

  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

onMounted(async () => {
  await channelStore.fetchBySlug(slug.value)
  scrollToBottom()
})

watch(slug, async (newSlug) => {
  if (newSlug) {
    pubStore.searchQuery = ''
    await channelStore.fetchBySlug(newSlug)
    scrollToBottom()
  }
})
</script>
