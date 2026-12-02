<template>
  <footer class="border-t border-rule">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-[0.9rem] text-graphite sm:px-8">
      <p>&copy; {{ new Date().getFullYear() }} Muhammad Ans</p>
      <NuxtLink to="/resume/muhammad-ans-resume.pdf" target="_blank" class="inline-flex min-h-11 items-center hover:text-ink">
        Download CV (PDF)
      </NuxtLink>
    </div>
  </footer>
</template>
