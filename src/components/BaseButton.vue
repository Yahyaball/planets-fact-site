<script setup lang="ts" vapor>
import { planetStyle } from '@/utils/planetStyle';
import { computed, resolveComponent } from 'vue';
import type { RouteLocationRaw } from 'vue-router';

const props = defineProps<{
  to?: RouteLocationRaw
  active?: boolean
  planet?: string
}>()

const componentTag = computed(() => {
  return props.to ? resolveComponent('RouterLink') : 'button'
})
</script>

<template>
  <component :is="componentTag" :to="to" :type="!to ? 'button' : undefined" :aria-selected="active ?? undefined"
    :class="[planet && planetStyle[planet]?.color ? `${planetStyle[planet]?.color} not-aria-selected:bg-transparent ring-1 ring-inset aria-selected:ring-transparent ring-neutral-0/20` : 'bg-purple-600', 'cursor-pointer h-5 lg:h-6 p-1.5 preset-11 lg:preset-9-bold uppercase flex items-center transition-[background-color,box-shadow]']">
    <slot></slot>
  </component>
</template>
