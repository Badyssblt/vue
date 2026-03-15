import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  modules: ['shadcn-nuxt', '@nuxtjs/color-mode', '@pinia/nuxt'],

  routeRules: {
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/profile': { ssr: false },
  },
  runtimeConfig: {
    public: {
      API_URL: "https://wra506d.davidannebicque.ovh"
    }
  },
  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: '',
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: './app/components/ui'
  },
})