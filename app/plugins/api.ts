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
        const isFormData = options.body instanceof FormData

        const mergedOptions: FetchOptions = {
            ...options,
            headers: {
                Authorization: token ? `Bearer ${token}` : '',
                ...(isFormData ? {} : {
                    'Content-Type': 'application/ld+json',
                    'Accept': 'application/ld+json',
                }),
                ...(options.headers || {}),
            },
        }

        try {
            return await $fetch<T>(`${baseURL}${path}`, mergedOptions as any)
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
        patch: <T = any>(path: string, body?: any, options?: FetchOptions) =>
            request<T>(path, {
                method: 'PATCH',
                body,
                headers: { 'Content-Type': 'application/merge-patch+json' },
                ...options,
            }),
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
