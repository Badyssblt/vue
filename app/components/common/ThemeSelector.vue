<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Moon, Sun, Monitor } from 'lucide-vue-next'

const colorMode = useColorMode()
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="h-9 w-9 glass-hover rounded-lg">
        <Sun class="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon class="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span class="sr-only">Changer le theme</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" class="glass-panel border-[var(--glass-border)]">
      <DropdownMenuItem @click="colorMode.preference = 'light'">
        <Sun class="mr-2 h-4 w-4" />
        Clair
      </DropdownMenuItem>
      <DropdownMenuItem @click="colorMode.preference = 'dark'">
        <Moon class="mr-2 h-4 w-4" />
        Sombre
      </DropdownMenuItem>
      <DropdownMenuItem @click="colorMode.preference = 'system'">
        <Monitor class="mr-2 h-4 w-4" />
        Systeme
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
