<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core';
import MenuBar from './components/MenuBar.vue';
import MobileMenu from './components/MobileMenu.vue';

const isTablet = useMediaQuery('(min-width: 48rem)')
</script>

<script setup lang="ts" vapor>
</script>

<template>
  <div class="min-h-dvh flex flex-col md:py-4 lg:pt-0 items-center">
    <MenuBar v-if="isTablet" />
    <MobileMenu v-else />
    <RouterView />
  </div>
</template>

<style scoped>
@reference "./assets/main.css";

:global(body) {
  @apply bg-navy-950 text-neutral-0 bg-stars min-h-dvh;
}
</style>
