<script setup lang="ts">
const props = defineProps<{
  headline?: string
  title?: string
  description?: string
  description2?: string
  ctaLabel?: string
  ctaTo?: string
}>()

const resolvedCtaTo = useLocaleTo(computed(() => props.ctaTo))
</script>

<template>
  <section class="py-16 sm:py-24">
    <UContainer>
      <SectionHeader v-if="headline || title" :headline="headline" :title="title" :description="description" />
      <div v-else-if="description" class="mx-auto max-w-3xl space-y-4 text-lg text-slate-600">
        <p class="font-semibold text-slate-800">
          {{ description }}
        </p>
        <p v-if="description2">
          {{ description2 }}
        </p>
      </div>
      <div class="mt-12 grid gap-6 sm:grid-cols-2">
        <MDCSlot :use="$slots.default" />
      </div>
      <div v-if="ctaLabel && resolvedCtaTo" class="mt-12 text-center">
        <UButton :to="resolvedCtaTo" size="xl" variant="outline">
          {{ ctaLabel }}
        </UButton>
      </div>
    </UContainer>
  </section>
</template>
