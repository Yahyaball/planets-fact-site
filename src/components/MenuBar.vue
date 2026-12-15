<script setup lang="ts" vapor>
import planetData from '@/data/data.json'
</script>

<template>
  <header class="flex flex-col gap-4 items-center">
    <span class="preset-4 uppercase">
      The Planets
    </span>
    <nav class="flex flex-col items-center gap-3.75">
      <ul class="flex gap-4 preset-10-bold uppercase opacity-75">
        <li v-for="planet in planetData" :key="planet.name">
          <RouterLink :to="`/${planet.name.toLowerCase()}`">
            {{ planet.name }}
          </RouterLink>
        </li>
      </ul>
      <div class="h-px w-dvw bg-neutral-0/20"></div>
    </nav>
  </header>
</template>
