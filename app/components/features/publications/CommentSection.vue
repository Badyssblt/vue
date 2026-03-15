<template>
  <div class="mt-2 space-y-2">
    <!-- Toggle -->
    <button
      @click="toggleComments"
      class="text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      <span v-if="!showComments">
        {{ commentCount > 0 ? `${commentCount} commentaire${commentCount > 1 ? 's' : ''}` : 'Commenter' }}
      </span>
      <span v-else>Masquer les commentaires</span>
    </button>

    <!-- Comments thread -->
    <div v-if="showComments" class="pl-4 border-l border-[var(--glass-border)] space-y-2">
      <div v-if="loading" class="text-xs text-muted-foreground">Chargement...</div>

      <div
        v-for="comment in comments"
        :key="comment['@id']"
        class="group/comment flex gap-2 py-1"
      >
        <Avatar class="w-6 h-6 flex-shrink-0">
          <AvatarImage :src="comment.auteur?.avatar ?? ''" />
          <AvatarFallback class="bg-primary text-primary-foreground text-[10px]">
            {{ (comment.auteur?.displayName || 'U').slice(0, 2).toUpperCase() }}
          </AvatarFallback>
        </Avatar>
        <div class="flex-1 min-w-0">
          <div class="flex items-baseline gap-2">
            <span class="text-xs font-medium">{{ comment.auteur?.displayName || 'Utilisateur' }}</span>
            <span class="text-[10px] text-muted-foreground">{{ formatDate(comment.createdAt) }}</span>
            <button
              v-if="isCommentOwner(comment)"
              class="opacity-0 group-hover/comment:opacity-100 text-[10px] text-destructive hover:underline transition-opacity"
              @click="deleteComment(comment)"
            >
              Supprimer
            </button>
          </div>
          <p class="text-sm whitespace-pre-wrap break-words">{{ comment.body }}</p>
        </div>
      </div>

      <!-- Input -->
      <div class="flex gap-2 items-center">
        <input
          v-model="newComment"
          type="text"
          placeholder="Ajouter un commentaire..."
          class="flex-1 text-sm py-1.5 px-3 rounded-lg bg-background/50 border border-border/50 outline-none focus:border-primary/50 transition-colors"
          @keyup.enter="submitComment"
        />
        <button
          @click="submitComment"
          :disabled="!newComment.trim()"
          class="text-xs text-primary hover:underline disabled:opacity-50 disabled:no-underline"
        >
          Envoyer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CommentService } from '~/services/CommentService'
import { useAuthStore } from '~/stores/auth'
import type { Comment } from '~/types/channel'

const props = defineProps<{
  publicationIri: string
  commentCount: number
}>()

const { $api } = useNuxtApp()
const authStore = useAuthStore()
const comments = ref<Comment[]>([])
const loading = ref(false)
const showComments = ref(false)
const newComment = ref('')

const isCommentOwner = (comment: Comment) =>
  authStore.user?.['@id'] === comment.auteur?.['@id']

const toggleComments = async () => {
  showComments.value = !showComments.value
  if (showComments.value && !comments.value.length) {
    loading.value = true
    try {
      const data = await CommentService.getByPublication($api, props.publicationIri)
      comments.value = data['hydra:member'] || []
    } catch { /* ignore */ } finally {
      loading.value = false
    }
  }
}

const submitComment = async () => {
  if (!newComment.value.trim()) return
  try {
    const comment = await CommentService.create($api, {
      body: newComment.value,
      publication: props.publicationIri,
    })
    if (comment) comments.value.push(comment)
    newComment.value = ''
  } catch { /* ignore */ }
}

const deleteComment = async (comment: Comment) => {
  if (!comment['@id']) return
  if (!confirm('Supprimer ce commentaire ?')) return
  const id = comment['@id'].split('/').pop()!
  try {
    await CommentService.delete($api, id)
    comments.value = comments.value.filter(c => c['@id'] !== comment['@id'])
  } catch { /* ignore */ }
}

const formatDate = (date?: string) => {
  if (!date) return ''
  const d = new Date(date)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) {
    return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  }
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}
</script>
