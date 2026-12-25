<script setup lang="ts">
defineProps<{
  icon?: string
  category?: string
  title: string
  question?: string
  link?: string
  linkLabel?: string
  links?: Array<{ href: string, label: string }>
}>()
</script>

<template>
  <div class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
    <div v-if="category" class="mb-3 flex flex-wrap gap-1.5">
      <UBadge
        v-for="cat in category.split('·').map((c) => c.trim())"
        :key="cat"
        variant="subtle"
        size="lg"
        :label="cat"
      />
    </div>
    <h3 class="mb-4 text-lg font-semibold text-slate-900">
      {{ title }}
    </h3>
    <p v-if="question" class="mb-3 font-semibold text-sky-700">
      {{ question }}
    </p>
    <div class="flex-1 text-base leading-relaxed text-slate-600 [&_strong]:mt-5 [&_strong]:mb-1 [&_strong]:block [&_strong]:font-semibold [&_strong]:not-italic [&_strong]:text-sky-700">
      <MDCSlot :use="$slots.default" />
    </div>
    <div v-if="links?.length || link" class="mt-5 flex flex-wrap gap-3">
      <UButton
        v-for="l in (links?.length ? links.map(l => ({ to: l.href, label: l.label })) : [{ to: link, label: linkLabel }])"
        :key="l.to"
        :to="l.to"
        target="_blank"
        size="md"
        variant="outline"
        trailing-icon="i-lucide-external-link"
      >
        {{ l.label }}
      </UButton>
    </div>
  </div>
</template>
