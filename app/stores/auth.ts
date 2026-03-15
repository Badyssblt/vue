import { defineStore } from 'pinia'
import type { Member } from '~/types/channel'
import { AuthService, type LoginPayload, type RegisterPayload } from '~/services/AuthService'

export const useAuthStore = defineStore('auth', () => {
  const { $api } = useNuxtApp()

  // State
  const user = ref<Member | null>(null)
  const token = useCookie('token', { maxAge: 60 * 60 * 24 * 7 })
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)

  // Actions
  const fetchUser = async () => {
    if (!isAuthenticated.value) return null
    try {
      const data = await AuthService.me($api)
      if (data) user.value = data
      return data
    } catch (err: any) {
      error.value = err.message || 'Erreur profil'
      return null
    }
  }

  const login = async (payload: LoginPayload) => {
    loading.value = true
    error.value = null
    try {
      const response = await AuthService.login($api, payload)
      if (response?.token) {
        token.value = response.token
        await fetchUser()
        return true
      }
      return false
    } catch (err: any) {
      error.value = err.data?.message || err.message || 'Identifiants incorrects'
      return false
    } finally {
      loading.value = false
    }
  }

  const register = async (payload: RegisterPayload) => {
    loading.value = true
    error.value = null
    try {
      const response = await AuthService.register($api, payload)
      if (response?.token) {
        token.value = response.token
        await fetchUser()
        return true
      }
      return false
    } catch (err: any) {
      error.value = err.data?.message || err.message || 'Erreur inscription'
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    token.value = null
    user.value = null
  }

  const checkAuth = async () => {
    if (isAuthenticated.value && !user.value) {
      await fetchUser()
    }
    return isAuthenticated.value
  }

  return {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    register,
    logout,
    fetchUser,
    checkAuth,
  }
})
