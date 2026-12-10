<script setup lang="ts" vapor>
import { getGeologyPng, getPlanetSvg } from '@/data/planetImages';
import { computed } from 'vue';

const props = defineProps({
  p: {
    type: Object,
    required: true
  }
})

const planetImage = computed(() => getPlanetSvg(props.p.images.planet))
const internalImage = computed(() => getPlanetSvg(props.p.images.internal))
const geologyImage = computed(() => getGeologyPng(props.p.images.geology))
</script>

<template>
  <main>
    <h1>
      {{ p.name }}
    </h1>
    <component :is="planetImage" v-if="planetImage" />
    <component :is="internalImage" v-if="internalImage" />
    <img v-if="geologyImage" :src="geologyImage" alt="">
  </main>
</template>
