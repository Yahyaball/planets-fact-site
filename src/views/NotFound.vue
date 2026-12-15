<script setup lang="ts" vapor>
import PlanetError from '@/assets/images/planet-404.svg?component'
import BaseButton from '@/components/BaseButton.vue';
</script>

<template>
  <main class="flex flex-col items-center justify-center-safe flex-1 px-3 pb-3 max-w-70">
    <div class="py-10">
      <PlanetError aria-hidden="true" class="h-[clamp(10.813rem,5.863rem+21.12vw,16rem)] " />
    </div>
    <div class="flex flex-col gap-2 text-center items-center pb-6">
      <h1 class="preset-3 lg:preset-2 uppercase w-25 lg:w-30 pb-[clamp(0rem,-1.431rem+6.107vw,1.5rem)]">Planet not
        discovered
        yet</h1>
      <p class="preset-10 px-2 lg:preset-8">Looks like this planet hasn't been discovered yet. Our astronomers
        are still searching the cosmos for it. Let's get you back to where it
        all started.</p>
    </div>
    <RouterLink to="/earth" class="w-full max-w-43.75">
      <BaseButton class="w-full text-center justify-center">Back to Earth</BaseButton>
    </RouterLink>
  </main>
</template>
