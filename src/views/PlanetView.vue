<script setup lang="ts" vapor>
import BaseTab from '@/components/BaseTab.vue';
import { getGeologyPng, getPlanetSvg } from '@/data/planetImages';
import { computed, ref } from 'vue';
import { planetStyle } from '@/utils/planetStyle';
import Source from '@/assets/images/icon-source.svg?component'
import InfoCard from '@/components/InfoCard.vue';
const props = defineProps({
  p: {
    type: Object,
    required: true
  }
})

const tabs = [
  { id: 'overview', labelSmall: 'Overview', label: 'Overview' },
  { id: 'structure', labelSmall: 'Structure', label: 'Internal Structure' },
  { id: 'geology', labelSmall: 'Surface', label: 'Surface Geology' },
]

type TabId = (typeof tabs)[number]['id']

const activeTab = ref<TabId>('overview')

const planetImage = computed(() => getPlanetSvg(props.p.images.planet))
const internalImage = computed(() => getPlanetSvg(props.p.images.internal))
const geologyImage = computed(() => getGeologyPng(props.p.images.geology))
</script>

<template>
  <main class="flex flex-col items-center flex-1 p-3">
    <div class="flex flex-col items-center">
      <div role="tablist" class="flex w-[calc(100%-3rem)] max-w-42 justify-between pt-2.5">
        <base-tab v-for="tab in tabs" :key="tab.id" :active="activeTab === tab.id" @click="activeTab = tab.id"
          class="min-w-10" :planet="p.name">{{
            tab.labelSmall }}</base-tab>
      </div>
      <div class="h-px w-dvw bg-neutral-0/20"></div>
    </div>
    <div class="flex flex-col flex-1 gap-3.5 w-full">
      <div class="flex flex-col items-center flex-1 gap-2">
        <div class="relative flex-1 flex items-center py-8 min-h-[clamp(24rem,13.504rem+44.784vw,35rem)]">
          <component :is="internalImage" v-if="activeTab === 'structure'" :class="planetStyle[p.name]?.size" />
          <component :is="planetImage" v-else :class="planetStyle[p.name]?.size" />
          <img v-if="activeTab === 'geology'" :src="geologyImage" alt="" draggable="false"
            class="absolute select-none pointer-events-none h-[clamp(6.25rem,3.268rem+12.723vw,9.375rem)] right-1/2 translate-x-1/2 translate-y-3/4">
        </div>
        <div class="min-h-[14.6875rem] text-center flex flex-col justify-between items-center">
          <div class="flex flex-col gap-2">
            <h1 class="preset-3 uppercase">{{ p.name }}</h1>
            <p class="preset-10">{{ p[activeTab]?.content }}</p>
          </div>
          <p class="flex preset-9 items-center gap-0.5">
            <span class="opacity-50">Source : <a :href="p[activeTab]?.source"
                class="font-bold underline">Wikipedia</a></span>
            <Source aria-hidden="true" class="w-1.5" />
          </p>
        </div>
      </div>
      <dl class="w-full flex flex-col gap-1">
        <InfoCard>
          <template #term>Rotation time</template>
          <template #definition>{{ p.rotation }}</template>
        </InfoCard>
        <InfoCard>
          <template #term>Revolution time</template>
          <template #definition>{{ p.revolution }}</template>
        </InfoCard>
        <InfoCard>
          <template #term>Radius</template>
          <template #definition>{{ p.radius }}</template>
        </InfoCard>
        <InfoCard>
          <template #term>Average temp.</template>
          <template #definition>{{ p.temperature }}</template>
        </InfoCard>
      </dl>
    </div>
  </main>
</template>
