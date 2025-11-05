// plugins/api.ts
import type { FetchOptions } from 'ofetch'

export default defineNuxtPlugin(() => {
    const config = useRuntimeConfig()
    const baseURL = config.public.API_URL


    const getToken = () => {

        return useCookie('token').value || ''
    }

    const request = async <T = any>(path: string, options: FetchOptions = {}): Promise<T> => {
        const token = getToken()

        const mergedOptions: FetchOptions = {
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
                'Content-Type': 'application/json',
                ...(options.headers || {}),
            },
            ...options,
        }

        try {
            return await $fetch<T>(`${baseURL}${path}`, mergedOptions)
        } catch (error: any) {

            console.error(`Erreur API sur ${path}:`, error)
            throw error
        }
    }

    const api = {
        get: <T = any>(path: string, options?: FetchOptions) =>
            request<T>(path, { method: 'GET', ...options }),
        post: <T = any>(path: string, body?: any, options?: FetchOptions) =>
            request<T>(path, { method: 'POST', body, ...options }),
        put: <T = any>(path: string, body?: any, options?: FetchOptions) =>
            request<T>(path, { method: 'PUT', body, ...options }),
        delete: <T = any>(path: string, options?: FetchOptions) =>
            request<T>(path, { method: 'DELETE', ...options }),
    }

    // ✅ Injection du service global
    return {
        provide: {
            api,
        },
    }
})
