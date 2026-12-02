<script setup lang="ts">
const links = [
  { label: 'Work', to: '/#work' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' }
]

const menuOpen = ref(false)

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
function toggleTheme () {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-rule bg-paper/85 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <NuxtLink to="/" class="inline-flex min-h-11 items-center whitespace-nowrap text-[1.05rem] font-bold tracking-tight">
        Muhammad Ans
      </NuxtLink>

      <nav class="hidden items-center gap-7 md:flex" aria-label="Sections">
        <NuxtLink
          v-for="link in links"
          :key="link.label"
          :to="link.to"
          class="inline-flex min-h-11 items-center text-[0.95rem] text-graphite transition-colors hover:text-ink"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-1">
        <div class="hidden sm:block">
          <NuxtLink to="/resume/muhammad-ans-resume.pdf" target="_blank" class="btn btn-solid !min-h-9 !px-4">
            Download CV
          </NuxtLink>
        </div>

        <ClientOnly>
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:text-ink"
            :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
            @click="toggleTheme"
          >
            <UIcon :name="isDark ? 'i-heroicons-sun' : 'i-heroicons-moon'" class="h-5 w-5" />
          </button>
          <template #fallback>
            <div class="h-11 w-11" />
          </template>
        </ClientOnly>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:text-ink md:hidden"
          aria-label="Open menu"
          @click="menuOpen = true"
        >
          <UIcon name="i-heroicons-bars-3" class="h-6 w-6" />
        </button>
      </div>
    </div>

    <USlideover v-model:open="menuOpen" :ui="{ content: 'w-[82vw] max-w-xs' }">
      <template #content>
        <div class="flex h-full flex-col bg-paper p-5">
          <div class="mb-8 flex items-center justify-between">
            <span class="text-lg font-bold">Muhammad Ans</span>
            <button
              type="button"
              class="inline-flex h-11 w-11 items-center justify-center rounded-lg text-graphite hover:text-ink"
              aria-label="Close menu"
              @click="menuOpen = false"
            >
              <UIcon name="i-heroicons-x-mark" class="h-6 w-6" />
            </button>
          </div>

          <nav class="flex flex-col" aria-label="Sections">
            <NuxtLink
              v-for="link in links"
              :key="link.label"
              :to="link.to"
              class="flex min-h-12 items-center border-b border-rule text-lg font-semibold"
              @click="menuOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
          </nav>

          <NuxtLink
            to="/resume/muhammad-ans-resume.pdf"
            target="_blank"
            class="btn btn-solid mt-8 justify-center"
            @click="menuOpen = false"
          >
            Download CV
          </NuxtLink>
        </div>
      </template>
    </USlideover>
  </header>
</template>
