<script setup lang="ts">
interface Project {
  title: string
  role?: string
  period?: string
  description: string
  tags: string[]
  image: string
  images?: string[]
  captions?: string[]
  highlights?: string[]
  liveRestricted?: boolean
  links: { demo: string; repo: string }
}

const props = defineProps<{
  project: Project | null
}>()

const open = defineModel<boolean>('open', { default: false })

const galleryRef = ref<any>(null)
const activeIndex = ref(0)
const slideCount = computed(() => props.project?.images?.length ?? 0)
const isBeginning = computed(() => activeIndex.value <= 0)
const isEnd = computed(() => activeIndex.value >= slideCount.value - 1)

const activeCaption = computed(() => props.project?.captions?.[activeIndex.value] || '')

function onSlideChange() {
  const swiper = galleryRef.value?.swiper
  if (swiper) activeIndex.value = swiper.activeIndex
}

function goNext() {
  galleryRef.value?.swiper?.slideNext()
}

function goPrev() {
  galleryRef.value?.swiper?.slidePrev()
}

async function attachGallery() {
  await nextTick()
  const el = galleryRef.value
  if (!el) return

  // swiper-element web component; wait for it to upgrade + self-initialize
  if (customElements.get('swiper-container')) {
    await customElements.whenDefined('swiper-container')
  }

  let attempts = 0
  while (!el.swiper && attempts < 20) {
    await new Promise(r => setTimeout(r, 50))
    attempts++
  }

  activeIndex.value = el.swiper?.activeIndex ?? 0
  el.addEventListener('swiperslidechange', onSlideChange)
}

watch(() => props.project, async (project) => {
  activeIndex.value = 0
  if (project?.images?.length) {
    await attachGallery()
  }
})
</script>

<template>
  <UModal v-model:open="open" :ui="{ content: 'w-[95vw] sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl max-h-[90vh]' }">
    <template #content>
      <div v-if="project" class="max-h-[90vh] overflow-y-auto">
        <!-- Gallery header — only rendered when images are actually provided -->
        <div v-if="project.images?.length" class="relative overflow-hidden rounded-t-lg bg-band">
          <ClientOnly>
            <swiper-container
              ref="galleryRef"
              class="w-full aspect-[16/10] sm:aspect-[16/9]"
              slides-per-view="1"
              grab-cursor="true"
            >
              <swiper-slide v-for="(img, i) in project.images" :key="i">
                <img
                  :src="img"
                  :alt="`${project.title} screenshot ${i + 1}`"
                  class="h-full w-full bg-band object-contain"
                >
              </swiper-slide>
            </swiper-container>
            <template #fallback>
              <div class="w-full aspect-video" :class="project.image" />
            </template>
          </ClientOnly>

          <!-- Explicit prev/next controls -->
          <template v-if="project.images.length > 1">
            <UButton
              icon="i-heroicons-chevron-left"
              size="md"
              class="absolute top-1/2 left-3 -translate-y-1/2 z-10 rounded-full !bg-gray-900/70 hover:!bg-gray-900/90 !text-white !ring-0 backdrop-blur"
              aria-label="Previous screenshot"
              :disabled="isBeginning"
              @click="goPrev"
            />
            <UButton
              icon="i-heroicons-chevron-right"
              size="md"
              class="absolute top-1/2 right-3 -translate-y-1/2 z-10 rounded-full !bg-gray-900/70 hover:!bg-gray-900/90 !text-white !ring-0 backdrop-blur"
              aria-label="Next screenshot"
              :disabled="isEnd"
              @click="goNext"
            />

            <div class="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-gray-900/70 text-white text-xs font-medium backdrop-blur">
              {{ activeIndex + 1 }} / {{ slideCount }}
            </div>
          </template>

          <UButton
            icon="i-heroicons-x-mark"
            size="sm"
            aria-label="Close"
            class="absolute top-3 right-3 z-10 rounded-full !bg-gray-900/70 hover:!bg-gray-900/90 !text-white !ring-0 backdrop-blur"
            @click="open = false"
          />
        </div>

        <p
          v-if="project.images?.length && activeCaption"
          class="px-6 pt-4 text-[0.95rem] text-graphite"
        >
          {{ activeCaption }}
        </p>

        <!-- No-gallery header: just a close button -->
        <div v-else-if="!project.images?.length" class="flex justify-end p-3">
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:text-ink"
            aria-label="Close"
            @click="open = false"
          >
            <UIcon name="i-heroicons-x-mark" class="h-6 w-6" />
          </button>
        </div>

        <div class="p-6" :class="project.images?.length ? '' : 'pt-0'">
          <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 class="text-2xl font-bold tracking-tight">{{ project.title }}</h3>
            <span v-if="project.period" class="text-graphite">{{ project.period }}</span>
          </div>
          <p v-if="project.role" class="mt-1 font-semibold text-accent">{{ project.role }}</p>

          <p class="mt-4 text-graphite">{{ project.description }}</p>

          <ul v-if="project.highlights?.length" class="mt-5 space-y-3 text-graphite">
            <li v-for="item in project.highlights" :key="item" class="border-l-2 border-accent pl-4">{{ item }}</li>
          </ul>

          <p class="mt-5 text-[0.95rem]"><span class="font-semibold">Stack:</span> {{ project.tags.join(', ') }}</p>

          <p v-if="project.liveRestricted" class="mt-4 flex items-center gap-2 text-[0.95rem] text-graphite">
            <UIcon name="i-heroicons-lock-closed" class="h-4 w-4 shrink-0" />
            Private client system. I can walk through it in an interview.
          </p>

          <a
            v-if="project.links.demo"
            :href="project.links.demo"
            target="_blank"
            rel="noopener"
            class="btn btn-solid mt-6"
          >
            Visit live site
            <UIcon name="i-heroicons-arrow-up-right" class="h-4 w-4" />
          </a>
        </div>
      </div>
    </template>
  </UModal>
</template>
