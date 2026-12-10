<script setup lang="ts" vapor>
import BaseTab from '@/components/BaseTab.vue';
import { getGeologyPng, getPlanetSvg } from '@/data/planetImages';
import { computed, ref } from 'vue';
const props = defineProps({
  p: {
    type: Object,
    required: true
  }
})

const tabs = [
  { id: 'overview', labelSmall: 'Overview', label: 'Overview' },
  { id: 'structure', labelSmall: 'Structure', label: 'Internal Structure' },
  { id: 'surface', labelSmall: 'Surface', label: 'Surface Geology' },
]

type TabId = (typeof tabs)[number]['id']

const activeTab = ref<TabId>('overview')

const currentTabContent = computed(() => {
  return tabs.find((tab) => tab.id === activeTab.value)
})

const planetImage = computed(() => getPlanetSvg(props.p.images.planet))
const internalImage = computed(() => getPlanetSvg(props.p.images.internal))
const geologyImage = computed(() => getGeologyPng(props.p.images.geology))

// TODO: Build planet description
</script>

<template>
  <main class="flex flex-col items-center">
    <div role="tablist" class="flex gap-6 pt-2.5">
      <base-tab v-for="tab in tabs" :key="tab.id" :active="activeTab === tab.id" @click="activeTab = tab.id"
        class="min-w-10" :planet="p.name">{{
          tab.labelSmall }}</base-tab>
    </div>
    <p>{{ currentTabContent }}</p>
    <component :is="planetImage" v-if="planetImage" />
    <component :is="internalImage" v-if="internalImage" />
    <img v-if="geologyImage" :src="geologyImage" alt="">
  </main>
</template>
