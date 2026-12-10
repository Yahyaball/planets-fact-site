<script setup lang="ts" vapor>
</script>

<template>
  <h1 class="font-spartan">You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
  </p>
  <RouterView />
</template>

<style scoped>
@reference "./assets/main.css";

:global(body) {
  @apply bg-navy-950 text-neutral-0 bg-[url('./assets/images/background-stars.svg')];
}
</style>
