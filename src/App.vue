<script setup lang="ts">
import MobileMenu from './components/MobileMenu.vue';

</script>

<script setup lang="ts" vapor>
</script>

<template>
  <div class="min-h-dvh flex flex-col">
    <MobileMenu />
    <RouterView />
  </div>
</template>

<style scoped>
@reference "./assets/main.css";

:global(body) {
  @apply bg-navy-950 text-neutral-0 bg-stars min-h-dvh;
}
</style>
