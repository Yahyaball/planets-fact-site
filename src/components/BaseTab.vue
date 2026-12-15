<script setup lang="ts" vapor>
import { planetStyle } from '@/utils/planetStyle';

defineProps<{
  active: boolean
  planet: string
}>()
</script>

<template>
  <button type="button" :aria-pressed="active"
    class="cursor-pointer preset-11 uppercase text-neutral-0/50 aria-pressed:text-neutral-0 hover:text-neutral-0 gap-0.25 flex flex-col group transition-colors">
    <slot />
    <span
      :class="[planetStyle[planet]?.color, 'h-0.5 border-0 opacity-0 group-aria-pressed:opacity-100 transition-opacity duration-220 ease-in-out']">
    </span>
  </button>
</template>
