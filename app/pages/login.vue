<script setup lang="ts">

const email = ref()
const password = ref()


const login = async () => {
  const body = {
    email: email.value,
    password: password.value
  }

  const { $api } = useNuxtApp()
  const response = await $api.post("/login", body)

  const token = useCookie('token')
  token.value = response.token

  await $fetch('/api/login', {
    method: "POST",
    body: JSON.stringify({email: "test", password: "password"})
  })
}


</script>

<template>
<div>
  <form @submit.prevent="login">
    <div>
      <Input placeholder="email" v-model="email"/>
      <Input placeholder="mot de passe" type="password" v-model="password"/>
    </div>
    <Button>Se connecter</Button>
  </form>
</div>
</template>

<style scoped>

</style>