<script setup lang="ts" vapor>
import { ref, watch } from 'vue';
import Hamburger from '@/assets/images/icon-hamburger.svg?component'
import Chevron from '@/assets/images/icon-chevron.svg?component'
import planetData from '@/data/data.json'
import { planetStyle } from '@/utils/planetStyle';
import { onKeyStroke, useScrollLock } from '@vueuse/core';
import { useRoute } from 'vue-router';

const route = useRoute()
const hamburgerButton = ref<HTMLButtonElement | null>(null)

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const isLocked = useScrollLock(document.documentElement)

watch(() => props.open, (open) => {
  isLocked.value = open
})

watch(() => route.path, (newPath) => {
  if (newPath) emit('update:open', false)
})

onKeyStroke('Escape', (e) => {
  if (!props.open) return
  e.preventDefault()
  emit('update:open', false)
  hamburgerButton.value?.focus()
})
</script>

<template>
  <header class="bg-navy-950 w-full">
    <div class="relative flex items-center justify-between px-3 h-8.5">
      <span class="preset-4 uppercase">
        The Planets
      </span>
      <button ref="hamburgerButton" type="button" :aria-expanded="open" aria-controls="mobile-navigation"
        aria-label="Toggle navigation menu" class="cursor-pointer" @click="emit('update:open', !open)">
        <Hamburger aria-hidden="true" class="w-3 opacity-[24.87%] hover:opacity-50 transition-opacity" />
      </button>
    </div>
    <hr class="h-px w-full border-neutral-0/20" />
    <Transition name="nav">
      <nav aria-label="Planet navigation" v-if="open" id="mobile-navigation"
        class="absolute bg-navy-950 w-full h-[calc(100dvh-4.3125rem)] py-5.5 px-3 z-30 overflow-auto overscroll-contain"
        @touchmove.stop>
        <ul class="flex flex-col gap-2.5">
          <li v-for="planet in planetData" :key="planet.name" class="flex flex-col gap-2.5 group">
            <RouterLink :to="`/${planet.name.toLowerCase()}`" class="flex items-center justify-between"
              @click="emit('update:open', false)">
              <div class="preset-7 uppercase flex gap-3">
                <span :class="[planetStyle[planet.name]?.color, 'size-2.5 inline-block rounded-full']"></span>
                {{ planet.name }}
              </div>
              <Chevron aria-hidden="true" class="h-1" />
            </RouterLink>
            <hr class="h-px w-full border-white/10 group-last:hidden">
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.nav-enter-active,
.nav-leave-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 220ms cubic-bezier(0.4, 0, 0.2, 1);
  }
}

.nav-enter-from,
.nav-leave-to {
  transform: translateX(100%);
}

.nav-enter-to,
.nav-leave-from {
  transform: translateX(0);
}
</style>
