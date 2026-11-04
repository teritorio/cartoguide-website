<script setup lang="ts">
const props = defineProps<{
  headline?: string
  title: string
  description: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
  screenshot?: string
  screenshotAlt?: string
  widgetUrl?: string
}>()

const resolvedPrimaryTo = useLocaleTo(computed(() => props.primaryTo))
const resolvedSecondaryTo = useLocaleTo(computed(() => props.secondaryTo))

const hasVisual = computed(() => !!(props.screenshot || props.widgetUrl))
</script>

<template>
  <section :class="hasVisual ? 'relative flex min-h-dvh flex-col justify-center overflow-hidden py-10 sm:py-12' : 'relative overflow-hidden py-24 sm:py-32'">
    <div class="hero-gradient absolute inset-0" />
    <div class="hero-map absolute inset-0" />
    <UContainer class="relative">
      <div class="mx-auto max-w-3xl text-center">
        <p v-if="headline" class="text-sm font-semibold text-primary">
          {{ headline }}
        </p>
        <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-6xl">
          {{ title }}
        </h1>
        <p class="mt-6 text-lg text-muted">
          {{ description }}
        </p>
        <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
          <UButton v-if="primaryLabel && resolvedPrimaryTo" :to="resolvedPrimaryTo" size="xl">
            {{ primaryLabel }}
          </UButton>
          <UButton v-if="secondaryLabel && resolvedSecondaryTo" :to="resolvedSecondaryTo" size="xl" variant="outline">
            {{ secondaryLabel }}
          </UButton>
        </div>
      </div>
      <div v-if="hasVisual" class="mt-8">
        <img
          v-if="screenshot"
          :src="screenshot"
          :alt="screenshotAlt || title"
          class="mx-auto max-w-full rounded-2xl border border-slate-200 shadow-2xl"
          style="max-height: 48vh; width: auto;"
          loading="eager"
        >
        <div v-else-if="widgetUrl" class="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl">
          <iframe :src="widgetUrl" :title="screenshotAlt || title" class="h-[480px] w-full" loading="lazy" allowfullscreen />
        </div>
      </div>
    </UContainer>
  </section>
</template>

<style>
@import '../../assets/css/hero-bg.css';
</style>
