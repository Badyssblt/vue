<template>
  <div data-testid="publication" class="group flex gap-4 py-2 px-3 -mx-2 rounded-lg glass-hover border border-transparent">
    <!-- Avatar -->
    <Avatar class="w-10 h-10 flex-shrink-0 mt-0.5">
      <AvatarImage :src="publication.author?.avatar ?? ''" />
      <AvatarFallback class="bg-primary text-primary-foreground text-sm">
        {{ getInitials(publication.author?.displayName || 'U') }}
      </AvatarFallback>
    </Avatar>

    <!-- Content -->
    <div class="flex-1 min-w-0">
      <div class="flex items-baseline gap-2">
        <span class="font-medium hover:underline cursor-pointer">
          {{ publication.author?.displayName || 'Utilisateur' }}
        </span>
        <span class="text-xs text-muted-foreground">
          {{ formatDate(publication.createdAt) }}
        </span>
        <span v-if="publication.updatedAt && publication.updatedAt !== publication.createdAt" class="text-xs text-muted-foreground italic">
          (modifie)
        </span>
      </div>

      <!-- Edit mode -->
      <template v-if="isEditing">
        <input
          v-model="editTitle"
          class="w-full mt-1 px-2 py-1 text-sm font-semibold rounded bg-background/50 border border-border/50 outline-none focus:border-primary/50"
        />
        <textarea
          v-model="editBody"
          rows="3"
          class="w-full mt-1 px-2 py-1 text-sm rounded bg-background/50 border border-border/50 outline-none focus:border-primary/50 resize-none"
        />
        <div class="flex gap-2 mt-1">
          <button class="text-xs text-primary hover:underline" @click="saveEdit">Sauvegarder</button>
          <button class="text-xs text-muted-foreground hover:underline" @click="cancelEdit">Annuler</button>
        </div>
      </template>

      <!-- Display mode -->
      <template v-else>
        <p v-if="publication.title" data-testid="publication-title" class="font-semibold">{{ publication.title }}</p>
        <p data-testid="publication-body" class="text-muted-foreground whitespace-pre-wrap break-words">{{ publication.body }}</p>
      </template>

      <!-- Media -->
      <MediaGallery v-if="publication.media?.length" :media="publication.media" />

      <!-- Reactions -->
      <div v-if="publication.reactions?.length" class="flex flex-wrap gap-1 mt-2">
        <button
          data-testid="publication-reaction-btn"
          class="flex items-center gap-1 px-2 py-0.5 rounded-md text-sm glass-panel border-primary/20 hover:border-primary/40 transition-colors"
          @click="handleToggleReaction"
        >
          <Heart class="w-3.5 h-3.5 text-primary" />
          <span class="text-muted-foreground">{{ publication.reactions.length }}</span>
        </button>
      </div>

      <!-- Comment Section -->
      <CommentSection
        v-if="publication['@id']"
        :publication-iri="publication['@id']"
        :comment-count="publication.comments?.length || 0"
      />
    </div>

    <!-- Actions on hover -->
    <div class="opacity-0 group-hover:opacity-100 flex items-start gap-0.5 transition-opacity">
      <ReactionPicker @react="handleToggleReaction" />
      <PublicationActions
        v-if="isOwner"
        @edit="startEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Heart } from 'lucide-vue-next'
import ReactionPicker from './ReactionPicker.vue'
import CommentSection from './CommentSection.vue'
import PublicationActions from './PublicationActions.vue'
import MediaGallery from './MediaGallery.vue'
import { usePublicationStore } from '~/stores/publications'
import { useAuthStore } from '~/stores/auth'
import type { Publication } from '~/types/channel'

const props = defineProps<{
  publication: Publication
}>()

const pubStore = usePublicationStore()
const authStore = useAuthStore()

const isOwner = computed(() =>
  authStore.user?.['@id'] === props.publication.author?.['@id'],
)

// Edit
const isEditing = ref(false)
const editTitle = ref('')
const editBody = ref('')

const startEdit = () => {
  editTitle.value = props.publication.title
  editBody.value = props.publication.body
  isEditing.value = true
}

const cancelEdit = () => {
  isEditing.value = false
}

const saveEdit = async () => {
  if (!props.publication['@id']) return
  const result = await pubStore.update(props.publication['@id'], {
    title: editTitle.value,
    body: editBody.value,
  })
  if (result) isEditing.value = false
}

// Delete
const handleDelete = async () => {
  if (!props.publication['@id']) return
  if (!confirm('Supprimer cette publication ?')) return
  await pubStore.remove(props.publication['@id'])
}

// Reaction
const handleToggleReaction = () => {
  if (props.publication['@id']) {
    pubStore.toggleReaction(props.publication['@id'], 'like')
  }
}

const getInitials = (name: string) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

const formatDate = (date?: string) => {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  const isToday = d.toDateString() === now.toDateString()

  if (isToday) {
    return `Aujourd'hui a ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`
  }
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}
</script>
