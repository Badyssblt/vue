
<script setup lang="ts">
import type { HTMLAttributes } from "vue"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Spinner from "~/components/ui/spinner/Spinner.vue"

const props = defineProps<{
  class?: HTMLAttributes["class"]
}>()

definePageMeta({
  layout: "empty"
})

const email = ref()
const password = ref()
const loading = ref(false)

const login = async () => {
  const body = {
    email: email.value,
    password: password.value
  }

  const { $api } = useNuxtApp()
  try {
    loading.value = true
    const response = await $api.post("/api/login", body)
    const token = useCookie('token')
    token.value = response.token

    navigateTo('/')
  }catch(error){
      console.log(error);
      
  }finally {
    loading.value = false
  }



}

</script>

<template>
  <div class="flex justify-center h-screen items-center">
    <Card class="w-full mb-22 md:w-1/2">
      <CardHeader>
        <CardTitle>Se connecter</CardTitle>
        <CardDescription>
          Entrer vos identifiants pour vous connecter
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form @submit.prevent="login">
          <FieldGroup>
            <Field>
              <FieldLabel for="email">
                Email
              </FieldLabel>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                v-model="email"
                required
              />
            </Field>
            <Field>
              <div class="flex items-center">
                <FieldLabel for="password">
                  Mot de passe
                </FieldLabel>
              </div>
              <Input id="password" type="password" required v-model="password"/>
            </Field>
            <Field>
              <Button type="submit" :disabled="loading">
                <Spinner class="animate-spin" v-if="loading" />
                Se connecter
              </Button>
              <FieldDescription class="text-center">
                Pas encore de compte ?
                <a href="#">
                  S'inscrire
                </a>
              </FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  </div>
</template>
