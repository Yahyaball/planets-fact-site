<script setup lang="ts" vapor>
import Hamburger from '../../assets/images/icon-hamburger.svg?component'
</script>

<template>
  <header class="bg-navy-950">
    <div class="flex items-center justify-between px-3 h-8.5">
      <span class="preset-4 uppercase">
        The Planets
      </span>
      <button type="button">
        <Hamburger aria-hidden="true" />
      </button>
    </div>
    <div class="h-px w-full bg-neutral-0/20"></div>
  </header>
</template>
