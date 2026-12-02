<script setup lang="ts">
// Faint turning contour rings behind Contact. The player loads only when the section
// is near, and it pauses off screen. Reduced motion gets one still frame.
const el = ref<HTMLElement>()
const config = useRuntimeConfig()
const base = (config.app.baseURL || '/').replace(/\/$/, '')

let anim: { play: () => void, pause: () => void, goToAndStop: (f: number, isFrame: boolean) => void, destroy: () => void } | undefined
let observer: IntersectionObserver | undefined

onMounted(() => {
  observer = new IntersectionObserver(async ([entry]) => {
    if (!entry?.isIntersecting) {
      anim?.pause()
      return
    }
    if (!anim) {
      const { default: lottie } = await import('lottie-web/build/player/lottie_light')
      if (!el.value) return
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      anim = lottie.loadAnimation({
        container: el.value,
        renderer: 'svg',
        loop: true,
        autoplay: !still,
        path: `${base}/lottie/contact-rings.json`
      })
      if (still) anim.goToAndStop(200, true)
      return
    }
    anim.play()
  }, { rootMargin: '200px' })
  if (el.value) observer.observe(el.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  anim?.destroy()
})
</script>

<template>
  <div ref="el" class="contact-lottie pointer-events-none" aria-hidden="true" />
</template>

<style scoped>
/* The file draws in white; recolour to the section's text colour so it works in both themes. */
.contact-lottie :deep(path) {
  stroke: var(--paper);
}
</style>
