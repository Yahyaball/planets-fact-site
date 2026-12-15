<script setup lang="ts">
import { ref, watch } from 'vue';
import { useMediaQuery } from '@vueuse/core';
import MenuBar from './components/MenuBar.vue';
import MobileMenu from './components/MobileMenu.vue';

const isTablet = useMediaQuery('(min-width: 48rem)')
const isMobileMenuOpen = ref(false)

watch(isTablet, (tablet) => {
  if (tablet) isMobileMenuOpen.value = false
})
</script>

<script setup lang="ts" vapor>
</script>

<template>
  <div class="min-h-dvh flex flex-col md:py-4 lg:pt-0 items-center">
    <MenuBar v-if="isTablet" />
    <MobileMenu v-else v-model:open="isMobileMenuOpen" />
    <div class="contents" :inert="isMobileMenuOpen">
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
@reference "./assets/main.css";

:global(body) {
  @apply bg-navy-950 text-neutral-0 bg-stars min-h-dvh;
}
</style>
