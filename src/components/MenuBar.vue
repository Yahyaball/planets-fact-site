<script setup lang="ts" vapor>
import planetData from '@/data/data.json'
import { planetStyle } from '@/utils/planetStyle';
</script>

<template>
  <header class="flex flex-col gap-3.75 lg:gap-0">
    <div class="flex flex-col gap-4 items-center lg:flex-row lg:justify-between lg:px-4 lg:py-3 lg:h-10.5">
      <span class="preset-4 uppercase">
        The Planets
      </span>
      <nav aria-label="Planet navigation" class="flex flex-col items-center">
        <ul class="flex gap-4 preset-10-bold uppercase">
          <li v-for="planet in planetData" :key="planet.name">
            <RouterLink :to="`/${planet.name.toLowerCase()}`"
              :class="['relative after:h-0.5 after:w-full after:absolute after:-bottom-4.5 lg:after:-top-4.5 after:right-1/2 after:translate-x-1/2 after:opacity-0 text-neutral-0/75 hover:text-neutral-0 transition-colors after:transition-opacity', planetStyle[planet.name]?.underline]">
              {{ planet.name }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
    <div class="h-px w-dvw bg-neutral-0/20"></div>
  </header>
</template>

<style scoped>
@reference "../assets/main.css";

.router-link-active {
  @apply after:opacity-100;
}
</style>
