<script setup lang="ts" vapor>
import planetData from '@/data/data.json'
</script>

<template>
  <header class="flex flex-col gap-3.75 lg:gap-0">
    <div class="flex flex-col gap-4 items-center lg:flex-row lg:justify-between lg:px-4 lg:py-3 lg:h-10.5">
      <span class="preset-4 uppercase">
        The Planets
      </span>
      <nav class="flex flex-col items-center">
        <ul class="flex gap-4 preset-10-bold uppercase opacity-75">
          <li v-for="planet in planetData" :key="planet.name">
            <RouterLink :to="`/${planet.name.toLowerCase()}`">
              {{ planet.name }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
    <div class="h-px w-dvw bg-neutral-0/20"></div>
  </header>
</template>
