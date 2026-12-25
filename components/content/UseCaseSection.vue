<script setup lang="ts">
defineProps<{
  question?: string
  link?: string
  linkLabel?: string
}>()
</script>

<template>
  <div class="mt-5 first:mt-0">
    <p v-if="question" class="mb-3 font-semibold text-sky-700">
      {{ question }}
    </p>
    <div class="leading-relaxed">
      <MDCSlot :use="$slots.default" />
    </div>
    <div v-if="link" class="mt-4">
      <UButton
        :to="link"
        target="_blank"
        size="md"
        variant="outline"
        trailing-icon="i-lucide-external-link"
      >
        {{ linkLabel }}
      </UButton>
    </div>
  </div>
</template>
