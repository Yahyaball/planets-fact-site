<script setup lang="ts" vapor>
defineProps<{
  active: boolean
}>()
</script>

<template>
  <button type="button" role="tab" :aria-selected="active" class="preset-11 uppercase">
    <slot />
    <hr class="border-1">
  </button>
</template>
