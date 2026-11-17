<script setup lang="ts">
const { t, locale } = useI18n()
const route = useRoute()

const collectionName = computed(() => `content_${locale.value}` as const)

const slug = computed(() => (route.params.slug as string[]) || [])

const path = computed(() => {
  return `/${locale.value}/${slug.value.join('/')}`
})

const { data: page } = await useAsyncData(
  () => `slug-${locale.value}-${slug.value.join('/')}`,
  () => queryCollection(collectionName.value).path(path.value).first(),
  { watch: [locale] },
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found' })
}

const baseUrl = 'https://cartoguide.teritorio.xyz'

const breadcrumbItems = computed(() => {
  const items: Array<{ '@type': string, 'position': number, 'name': string, 'item': string }> = [
    { '@type': 'ListItem', 'position': 1, 'name': 'CartoGuide', 'item': `${baseUrl}/${locale.value}/` },
  ]
  if (slug.value.length > 0 && page.value?.title)
    items.push({ '@type': 'ListItem', 'position': 2, 'name': page.value.title, 'item': `${baseUrl}${path.value}/` })
  return items
})

useHead({
  title: () => page.value?.title,
  meta: [
    { name: 'description', content: () => page.value?.description },
  ],
  script: computed(() => [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': breadcrumbItems.value }),
  }]),
})

useSeoMeta({
  twitterTitle: () => page.value?.title,
  twitterDescription: () => page.value?.description,
})
</script>

<template>
  <UContainer class="py-16">
    <div class="prose dark:prose-invert max-w-none">
      <ContentRenderer :value="page!">
        <template #empty>
          <p class="text-muted">
            {{ t('page.empty') }}
          </p>
        </template>
      </ContentRenderer>
    </div>
  </UContainer>
</template>
