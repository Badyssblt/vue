export default defineNuxtRouteMiddleware((to) => {
  const token = useCookie('token')

  // Routes publiques qui ne nécessitent pas d'authentification
  const publicRoutes = ['/login', '/register', '/forgot-password']

  if (!token.value && !publicRoutes.includes(to.path)) {
    return navigateTo('/login')
  }

  // Rediriger vers l'accueil si l'utilisateur est connecté et essaie d'accéder aux pages d'auth
  if (token.value && publicRoutes.includes(to.path)) {
    return navigateTo('/')
  }
})
