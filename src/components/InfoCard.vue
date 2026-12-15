<script setup lang="ts" vapor>
</script>

<template>
  <div class="h-6 ring-1 ring-inset ring-neutral-0/20 px-3 flex items-center justify-between">
    <dt class="preset-12 uppercase text-neutral-0/50">
      <slot name="term"></slot>
    </dt>
    <dd class="preset-6 uppercase">
      <slot name="definition"></slot>
    </dd>
  </div>
</template>
