<script setup lang="ts" vapor>
</script>

<template>
  <div
    class="h-6 ring-1 ring-inset ring-neutral-0/20 px-3 flex items-center justify-between md:flex-col md:min-h-11 md:gap-0.75 md:justify-center md:items-start text-center md:text-start lg:min-h-16 lg:gap-0.5">
    <dt class="preset-12 uppercase text-neutral-0/50 lg:preset-10-bold">
      <slot name="term"></slot>
    </dt>
    <dd class="preset-6 md:preset-5 uppercase lg:preset-3">
      <slot name="definition"></slot>
    </dd>
  </div>
</template>
