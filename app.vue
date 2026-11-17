<script setup lang="ts">
import { en, es, fr } from '@nuxt/ui/locale'

const uiLocales: Record<string, typeof en> = { en, fr, es }

const { t, locale } = useI18n()
const route = useRoute()
const uiLocale = computed(() => uiLocales[locale.value] || en)

useSeoMeta({
  description: () => t('seo.description'),
  twitterDescription: () => t('seo.description'),
  ogImageAlt: () => t('seo.ogImageAlt'),
})

useHead({
  link: [
    { rel: 'manifest', href: () => `/site.${locale.value}.webmanifest` },
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          'name': 'Teritorio',
          'url': 'https://www.teritorio.fr',
          'logo': 'https://www.teritorio.fr/wp-content/themes/teritorio/assets/images/favicon/favicon-194x194.png',
          'sameAs': ['https://github.com/teritorio'],
        },
        {
          '@type': 'SoftwareApplication',
          'name': 'CartoGuide',
          'operatingSystem': 'Web',
          'applicationCategory': 'GISApplication',
          'offers': {
            '@type': 'Offer',
            'price': 0,
            'priceCurrency': 'EUR',
          },
          'license': 'https://www.gnu.org/licenses/agpl-3.0.html',
          'author': {
            '@type': 'Organization',
            'name': 'Teritorio',
            'url': 'https://www.teritorio.fr',
          },
        },
      ],
    }),
  }],
})
</script>

<template>
  <UApp :locale="uiLocale">
    <NuxtLayout>
      <NuxtPage :page-key="route.path" />
    </NuxtLayout>
  </UApp>
</template>
