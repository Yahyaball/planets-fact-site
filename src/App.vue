<script setup lang="ts">
import MobileMenu from './components/menu-bar/MobileMenu.vue';

</script>

<script setup lang="ts" vapor>
</script>

<template>
  <MobileMenu />
  <RouterView />
</template>

<style scoped>
@reference "./assets/main.css";

:global(body) {
  @apply bg-navy-950 text-neutral-0 bg-[url('./assets/images/background-stars.svg')];
}
</style>
