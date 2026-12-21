<script setup lang="ts">
const props = defineProps<{ columns?: 2 | 3 }>()

const GRID_COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
}

const gridClass = computed(() => GRID_COLS[props.columns ?? 3] ?? 'sm:grid-cols-2 lg:grid-cols-3')

provide('featureSectionBg', ref('accent'))
</script>

<template>
  <UContainer class="py-12 sm:py-16">
    <div class="grid grid-cols-1 gap-4" :class="gridClass">
      <MDCSlot :use="$slots.default" />
    </div>
  </UContainer>
</template>
