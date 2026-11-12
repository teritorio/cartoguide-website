<script setup lang="ts">
import { useEventListener } from '@vueuse/core'

const props = defineProps<{
  tabs?: string[]
}>()
const HASH_RE = /^#/
const PANEL_PREFIX_RE = /^panel-/

const route = useRoute()

const activeIndex = ref(0)
const tabRefs = ref<HTMLButtonElement[]>([])

provide('activeSectionTab', computed(() => props.tabs?.[activeIndex.value] ?? ''))

function indexFromHash(hash: string): number {
  if (!props.tabs || !hash)
    return -1
  const id = hash.replace(HASH_RE, '')
  return props.tabs.findIndex(tab => toAnchorId(tab) === id)
}

function tabIndexForElement(el: Element): number {
  const panel = el.closest('section[role="tabpanel"]')
  if (!panel || !props.tabs)
    return -1
  const panelId = panel.id.replace(PANEL_PREFIX_RE, '')
  return props.tabs.findIndex(tab => toAnchorId(tab) === panelId)
}

function activateFromHash(hash: string, scroll = false) {
  if (!hash)
    return

  const id = hash.replace(HASH_RE, '')
  const tabIdx = indexFromHash(hash)
  if (tabIdx !== -1) {
    activeIndex.value = tabIdx
    if (scroll)
      nextTick(() => document.getElementById(`panel-${id}`)?.scrollIntoView({ behavior: 'smooth' }))
    return
  }

  const el = document.getElementById(id)
  if (!el)
    return
  const featureTabIdx = tabIndexForElement(el)
  if (featureTabIdx === -1)
    return
  activeIndex.value = featureTabIdx
  if (scroll)
    nextTick(() => el.scrollIntoView({ behavior: 'smooth' }))
}

onMounted(() => activateFromHash(route.hash, true))

useEventListener('popstate', () => activateFromHash(window.location.hash, true))

function selectTab(index: number) {
  activeIndex.value = index
  const tab = props.tabs?.[index]
  if (tab && import.meta.client)
    history.replaceState(null, '', `#${toAnchorId(tab)}`)
}

function handleKeydown(event: KeyboardEvent, index: number) {
  const tabs = props.tabs
  if (!tabs?.length)
    return

  const count = tabs.length
  let target = -1

  if (event.key === 'ArrowRight') {
    target = (index + 1) % count
  }
  else if (event.key === 'ArrowLeft') {
    target = (index - 1 + count) % count
  }
  else if (event.key === 'Home') {
    target = 0
  }
  else if (event.key === 'End') {
    target = count - 1
  }

  if (target !== -1) {
    event.preventDefault()
    tabRefs.value[target]?.focus()
    selectTab(target)
  }
}
</script>

<template>
  <div>
    <div class="sticky top-16 z-20 border-b border-slate-200 bg-white shadow-sm">
      <UContainer>
        <nav role="tablist" class="-mb-px flex overflow-x-auto" aria-label="Feature sections">
          <button
            v-for="(tab, i) in tabs"
            :id="`tab-${toAnchorId(tab)}`"
            :ref="(el: unknown) => { if (el) tabRefs[i] = el as HTMLButtonElement }"
            :key="i"
            type="button"
            role="tab"
            :aria-selected="i === activeIndex"
            :aria-controls="`panel-${toAnchorId(tab)}`"
            :tabindex="i === activeIndex ? 0 : -1"
            class="shrink-0 whitespace-nowrap border-b-2 px-5 py-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none"
            :class="i === activeIndex
              ? 'border-primary text-primary'
              : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'"
            @click="selectTab(i)"
            @keydown="handleKeydown($event, i)"
          >
            {{ tab }}
          </button>
        </nav>
      </UContainer>
    </div>
    <MDCSlot :use="$slots.default" />
  </div>
</template>
