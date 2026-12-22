<script setup lang="ts">
defineProps<{
  icon?: string
  category?: string
  title: string
  question?: string
  link?: string
  linkLabel?: string
}>()
</script>

<template>
  <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
    <div v-if="category" class="mb-3 flex items-center gap-2">
      <span class="h-0.5 w-4 shrink-0 bg-primary" />
      <span class="text-xs font-semibold uppercase tracking-widest text-primary">{{ category }}</span>
    </div>
    <div class="mb-4 flex items-center gap-3">
      <div v-if="icon" class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <UIcon :name="icon" class="size-5 text-primary" />
      </div>
      <h3 class="text-lg font-semibold text-slate-900">
        {{ title }}
      </h3>
    </div>
    <p v-if="question" class="mb-3 font-semibold text-sky-700">
      {{ question }}
    </p>
    <div class="text-base leading-relaxed text-slate-600 [&_strong]:mt-5 [&_strong]:mb-1 [&_strong]:block [&_strong]:font-semibold [&_strong]:not-italic [&_strong]:text-sky-700">
      <MDCSlot :use="$slots.default" />
    </div>
    <div v-if="link" class="mt-5">
      <UButton
        :to="link"
        target="_blank"
        size="sm"
        variant="outline"
        trailing-icon="i-lucide-external-link"
      >
        {{ linkLabel }}
      </UButton>
    </div>
  </div>
</template>
