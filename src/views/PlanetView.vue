<script setup lang="ts" vapor>
import BaseTab from '@/components/BaseTab.vue';
import { getGeologyPng, getPlanetSvg } from '@/data/planetImages';
import { computed, ref } from 'vue';
import { planetStyle } from '@/utils/planetStyle';
import Source from '@/assets/images/icon-source.svg?component'
import InfoCard from '@/components/InfoCard.vue';
import BaseButton from '@/components/BaseButton.vue';
import { useMediaQuery } from '@vueuse/core';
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

const isTablet = useMediaQuery('(min-width: 48rem)')
</script>

<template>
  <main class="flex flex-col items-center flex-1 px-3 pb-3 md:px-5 md:pb-0.5 max-w-137.5 w-full">
    <div v-if="!isTablet" class="flex flex-col items-center pt-2.5">
      <div role="tablist" class="flex w-[calc(100%-3rem)] max-w-42 justify-between">
        <base-tab v-for="tab in tabs" :key="tab.id" :active="activeTab === tab.id" @click="activeTab = tab.id"
          class="min-w-10" :planet="p.name">{{
            tab.labelSmall }}</base-tab>
      </div>
      <div class="h-px w-dvw bg-neutral-0/20"></div>
    </div>
    <div class="flex flex-col flex-1 gap-3.5 w-full">
      <div class="flex flex-col items-center flex-1 gap-2 lg:flex-row">
        <div
          class="relative flex-1 flex items-center min-h-[clamp(16rem,6.1rem+42.239vw,26.375rem)] lg:min-h-[clamp(36.375rem,23.452rem+20.192vw,41.625rem)] lg:min-w-[clamp(36.375rem,23.452rem+20.192vw,41.625rem)] justify-center">
          <component :is="internalImage" v-if="activeTab === 'structure'" :class="planetStyle[p.name]?.size" />
          <component :is="planetImage" v-else :class="planetStyle[p.name]?.size" />
          <img v-if="activeTab === 'geology'" :src="geologyImage" alt="" draggable="false"
            class="absolute select-none pointer-events-none h-[clamp(6.25rem,3.268rem+12.723vw,9.375rem)] right-1/2 translate-x-1/2 translate-y-3/4 lg:h-25 lg:translate-y-[90%]">
        </div>
        <div class="md:flex md:justify-between md:w-full md:items-center lg:flex-col lg:w-43.75 lg:min-h-67.75">
          <div
            class="min-h-[14.6875rem] md:min-h-[15.8125rem] text-center flex flex-col justify-between items-center md:w-[21.1875rem] md:text-start md:items-start lg:h-auto lg:justify-start lg:gap-3 lg:flex-1">
            <div class="flex flex-col gap-2 lg:gap-3" aria-live="polite">
              <h1 class="preset-3 uppercase lg:preset-1">{{ p.name }}</h1>
              <p class="preset-10 lg:preset-8">{{ p[activeTab]?.content }}</p>
            </div>
            <p class="flex preset-9 items-center gap-0.5 lg:preset-8 lg:gap-1">
              <span class="opacity-50">Source : <a :href="p[activeTab]?.source"
                  class="font-bold underline">Wikipedia</a></span>
              <Source aria-hidden="true" class="w-1.5" />
            </p>
          </div>
          <ul v-if="isTablet" class="min-w-[17.5625rem] flex flex-col gap-2 lg:min-w-full">
            <li v-for="(tab, i) in tabs" :key="tab.id">
              <BaseButton class="gap-2 lg:gap-3.75 w-full" :planet="p.name" :active="tab.id === activeTab"
                @click="activeTab = tab.id">
                <span class="opacity-50">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
                {{ tab.label }}
              </BaseButton>
            </li>
          </ul>
        </div>
      </div>
      <dl class="w-full flex flex-col gap-1 md:flex-row md:gap-1.25" aria-live="polite">
        <InfoCard class="md:flex-1">
          <template #term>Rotation time</template>
          <template #definition>{{ p.rotation }}</template>
        </InfoCard>
        <InfoCard class="md:flex-1">
          <template #term>Revolution time</template>
          <template #definition>{{ p.revolution }}</template>
        </InfoCard>
        <InfoCard class="md:flex-1">
          <template #term>Radius</template>
          <template #definition>{{ p.radius }}</template>
        </InfoCard>
        <InfoCard class="md:flex-1">
          <template #term>Average temp.</template>
          <template #definition>{{ p.temperature }}</template>
        </InfoCard>
      </dl>
    </div>
  </main>
</template>
