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
const transitionName = computed(() =>
  activeTab.value === 'structure' ? 'wipe-left' : 'wipe-right'
)
const activeImageKey = computed(() => activeTab.value === 'structure' ? 'internal' : 'planet')

const activePlanetImage = computed(() => activeImageKey.value === 'internal' ? internalImage.value : planetImage.value)

const isTablet = useMediaQuery('(min-width: 48rem)')
</script>

<template>
  <main class="flex flex-col items-center flex-1 px-3 pb-3 md:px-5 md:pb-0.5 max-w-137.5 w-full">
    <div v-if="!isTablet" class="flex flex-col items-center pt-2.5">
      <div role="group" aria-label="Planet information view" class="flex w-[calc(100%-3rem)] max-w-42 justify-between">
        <base-tab v-for="tab in tabs" :key="tab.id" :active="activeTab === tab.id" @click="activeTab = tab.id"
          class="min-w-10" :planet="p.name">{{
            tab.labelSmall }}</base-tab>
      </div>
      <div class="h-px w-dvw bg-neutral-0/20"></div>
    </div>
    <div class="flex flex-col flex-1 gap-3.5 w-full lg:justify-center">
      <div class="flex flex-col items-center max-lg:flex-1 gap-2 lg:flex-row">
        <div
          class="relative overflow-hidden flex-1 flex items-center min-h-[clamp(16rem,6.1rem+42.239vw,26.375rem)] lg:min-h-[clamp(36.375rem,23.452rem+20.192vw,41.625rem)] lg:min-w-[clamp(36.375rem,23.452rem+20.192vw,41.625rem)] justify-center">
          <Transition :name="transitionName">
            <div :key="activeImageKey" class="w-fit h-fit">
              <component :is="activePlanetImage" :class="planetStyle[p.name]?.size" aria-hidden="true" />
            </div>
          </Transition>
          <Transition name="geology">
            <img v-if="activeTab === 'geology'" :src="geologyImage" alt="" draggable="false"
              class="absolute z-20 select-none pointer-events-none h-[clamp(6.25rem,3.268rem+12.723vw,9.375rem)] right-1/2 translate-x-1/2 translate-y-3/4 lg:h-25 lg:translate-y-[90%]">
          </Transition>
        </div>
        <div class="md:flex md:justify-between md:w-full md:items-center lg:flex-col lg:w-43.75 lg:min-h-67.75">
          <div
            class="min-h-[14.6875rem] md:min-h-[15.8125rem] text-center flex flex-col justify-between items-center md:w-[21.1875rem] md:text-start md:items-start lg:h-auto lg:justify-start lg:gap-3 lg:flex-1">
            <div class="flex flex-col gap-2 lg:gap-3">
              <h1 class="preset-3 uppercase lg:preset-1">{{ p.name }}</h1>
              <p class="preset-10 lg:preset-8">{{ p[activeTab]?.content }}</p>
            </div>
            <p class="flex preset-9 items-center gap-0.5 lg:preset-8 lg:gap-1">
              <span class="text-neutral-0/50">Source : <a :href="p[activeTab]?.source" target="_blank"
                  rel="noopener noreferrer" class="font-bold underline hover:text-neutral-0 transition-colors">Wikipedia
                </a></span>
              <Source aria-hidden="true" class="w-1.5" />
            </p>
          </div>
          <ul role="group" aria-label="Planet information view" v-if="isTablet"
            class="min-w-[17.5625rem] flex flex-col gap-2 lg:min-w-full">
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
      <dl class="w-full flex flex-col gap-1 md:flex-row md:gap-1.25">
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

<style scoped>
.geology-enter-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: scale 0.75s linear(0, 0.0114, 0.0427, 0.0898, 0.149, 0.2169, 0.2906, 0.3673, 0.445, 0.5216, 0.5958, 0.6663, 0.7321, 0.7926, 0.8474, 0.8962, 0.9389, 0.9758, 1.0069, 1.0325, 1.053, 1.0689, 1.0805, 1.0884, 1.093, 1.0947, 1.0941, 1.0915, 1.0873, 1.0819, 1.0756, 1.0687, 1.0614, 1.0541, 1.0468, 1.0397, 1.0329, 1.0266, 1.0208, 1.0155, 1.0107, 1.0066, 1.003, 0.9999, 0.9974, 0.9953, 0.9937, 0.9926, 0.9917, 0.9913, 0.991, 0.9911, 0.9913, 0.9916, 0.9921, 0.9927, 0.9934, 0.994, 0.9947, 0.9954, 0.9961, 0.9968, 0.9974, 0.9979, 0.9984, 0.9989, 0.9993, 0.9997, 1, 1.0002, 1.0004, 1.0006, 1.0007, 1.0008, 1.0008, 1.0008, 1.0008, 1.0008, 1.0008, 1.0008, 1.0007, 1.0006, 1.0006, 1.0005, 1.0004, 1.0004, 1.0003, 1.0003, 1.0002, 1.0002, 1.0001, 1.0001, 1, 1, 1, 1, 0.9999, 0.9999, 0.9999, 0.9999, 1);
    transform-origin: top;
  }
}

.geology-leave-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: scale 0.5s linear(0, -0.0002, -0.0007, -0.0015, -0.0025, -0.0039, -0.0055, -0.0074, -0.0095, -0.0118, -0.0143, -0.017, -0.0198, -0.0228, -0.0259, -0.0291, -0.0325, -0.0359, -0.0393, -0.0429, -0.0464, -0.05, -0.0535, -0.0571, -0.0606, -0.0641, -0.0675, -0.0708, -0.074, -0.0771, -0.0801, -0.0829, -0.0856, -0.0881, -0.0904, -0.0925, -0.0943, -0.096, -0.0973, -0.0984, -0.0992, -0.0997, -0.0998, -0.0997, -0.0991, -0.0982, -0.0969, -0.0952, -0.0931, -0.0905, -0.0875, -0.084, -0.08, -0.0756, -0.0706, -0.065, -0.059, -0.0523, -0.0451, -0.0372, -0.0288, -0.0197, -0.01, 0.0004, 0.0115, 0.0232, 0.0357, 0.0489, 0.0629, 0.0776, 0.0931, 0.1094, 0.1265, 0.1444, 0.1632, 0.1828, 0.2033, 0.2247, 0.247, 0.2702, 0.2944, 0.3195, 0.3456, 0.3727, 0.4008, 0.4299, 0.46, 0.4912, 0.5235, 0.5568, 0.5913, 0.6269, 0.6636, 0.7014, 0.7405, 0.7807, 0.8221, 0.8647, 0.9085, 0.9536, 1);
    transform-origin: top;
  }
}

.geology-enter-from,
.geology-leave-to {
  scale: 0;
}

.wipe-left-enter-active,
.wipe-left-leave-active,
.wipe-right-enter-active,
.wipe-right-leave-active {
  @media (prefers-reduced-motion: no-preference) {
    transition: clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1);
    will-change: clip-path;
  }
}

.wipe-left-leave-active,
.wipe-right-leave-active {
  position: absolute;
  inset: 0;
  z-index: 1;
  top: 50%;
  left: 50%;
  transform: translateY(-50%) translateX(-50%);
}

.wipe-left-enter-active,
.wipe-right-enter-active {
  position: relative;
  z-index: 2;
}

.wipe-left-enter-from,
.wipe-left-leave-to {
  clip-path: inset(0 100% 0 0);
}

.wipe-left-enter-to,
.wipe-left-leave-from,
.wipe-right-enter-to,
.wipe-right-leave-from {
  clip-path: inset(0 0 0 0);
}

.wipe-right-enter-from,
.wipe-right-leave-to {
  clip-path: inset(0 0 0 100%);
}
</style>
