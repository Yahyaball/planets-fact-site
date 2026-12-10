<script setup lang="ts" vapor>
import { ref } from 'vue';
import Hamburger from '../../assets/images/icon-hamburger.svg?component'
import Chevron from '../../assets/images/icon-chevron.svg?component'
import planetData from '@/data/data.json'

interface Styling {
  color: string;
}

type PlanetData = (typeof planetData)[number]
const colorStyle: Record<PlanetData["name"], Styling> = {
  Mercury: {
    color: 'bg-sky-400'
  },
  Venus: {
    color: 'bg-amber-400'
  },
  Earth: {
    color: 'bg-purple-600'
  },
  Mars: {
    color: 'bg-orange-600'
  },
  Jupiter: {
    color: 'bg-red-500'
  },
  Saturn: {
    color: 'bg-bronze-700'
  },
  Uranus: {
    color: 'bg-teal-400'
  },
  Neptune: {
    color: 'bg-blue-600'
  },
}

const isOpen = ref(false)
</script>

<template>
  <header class="bg-navy-950">
    <div class="relative flex items-center justify-between px-3 h-8.5">
      <span class="preset-4 uppercase">
        The Planets
      </span>
      <button type="button" :aria-expanded="isOpen" aria-label="Toggle navigation menu"
        class="cursor-pointer opacity-[24.87%]" @click="isOpen = !isOpen">
        <Hamburger aria-hidden="true" />
      </button>
    </div>
    <hr class="h-px w-full border-neutral-0/20" />
    <Transition name="nav">
      <nav v-if="isOpen" class="absolute bg-navy-950 w-full h-[calc(100dvh-4.3125rem)] pt-5.5 px-3">
        <ul class="flex flex-col gap-2.5">
          <li v-for="planet in planetData" :key="planet.name" class="flex flex-col gap-2.5 group">
            <RouterLink :to="`/${planet.name.toLowerCase()}`" class="flex items-center justify-between"
              @click="isOpen = false">
              <div class="preset-7 uppercase flex gap-3">
                <span :class="[colorStyle[planet.name]?.color, 'size-2.5 inline-block rounded-full']"></span>
                {{ planet.name }}
              </div>
              <Chevron aria-hidden="true" />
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
  transition: transform 220ms cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-enter-from,
.nav-leave-to {
  transform: translateX(100%);

  @media (prefers-reduced-motion: reduce) {
    transform: translateX(0);
  }
}

.nav-enter-to,
.nav-leave-from {
  transform: translateX(0);
}
</style>
