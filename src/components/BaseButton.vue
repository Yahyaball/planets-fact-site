<script setup lang="ts" vapor>
import { planetStyle } from '@/utils/planetStyle';

defineProps<{
  active?: boolean
  planet?: string
}>()
</script>

<template>
  <button type="button" :aria-selected="active ?? undefined"
    :class="[planet && planetStyle[planet]?.color ? `${planetStyle[planet]?.color} not-aria-selected:bg-transparent ring-1 ring-inset aria-selected:ring-transparent ring-neutral-0/20` : 'bg-purple-600', 'cursor-pointer h-5 lg:h-6 p-1.5 preset-11 lg:preset-9-bold uppercase flex items-center transition-[background-color,box-shadow]']">
    <slot></slot>
  </button>
</template>
