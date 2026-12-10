<script setup lang="ts" vapor>
defineProps<{
  active: boolean
}>()
</script>

<template>
  <button type="button" role="tab" :aria-selected="active"
    class="cursor-pointer preset-11 uppercase text-neutral-0/50 aria-selected:text-neutral-0 gap-0.25 flex flex-col group transition-colors">
    <slot />
    <hr class="h-0.5 border-0 bg-sky-400/0 group-aria-selected:bg-sky-400 transition-colors duration-220 ease-in-out">
  </button>
</template>
