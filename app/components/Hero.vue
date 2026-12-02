<script setup lang="ts">
// Products that are live today. This list is the proof, so it leads the page.
const liveProducts = [
  { name: 'Safareva', what: 'Travel marketplace, built solo', url: 'https://safareva.com/', host: 'safareva.com' },
  { name: 'Agilestsol EV', what: 'Quotes and invoices for an EV-charger retailer', url: 'https://ev.agilestsol.com/', host: 'ev.agilestsol.com' },
  { name: 'Agilestsol Tools', what: '35 file tools that run in the browser', url: 'https://agilestsol.com/tools/', host: 'agilestsol.com/tools' },
  { name: 'UQU Journals', what: 'Journal publishing for Umm Al-Qura University', url: 'https://production.uqujournalsys.org/', host: 'uqujournalsys.org' }
]
</script>

<template>
  <section id="home" class="mx-auto max-w-6xl overflow-x-clip px-5 pb-20 pt-16 sm:px-8 md:pb-28 md:pt-24">
    <div class="grid items-center gap-12 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_27rem]">
      <div>
        <p class="rise text-graphite" style="--d: 0ms">
          Full-stack developer, Lahore. Open to senior and lead roles, and contract work.
        </p>

        <h1 class="rise mt-6 max-w-4xl text-[2.6rem] font-bold leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-[3.4rem] xl:text-[3.75rem]" style="--d: 90ms">
          Twelve years building Laravel and Vue products, and keeping them running in production.
        </h1>

        <p class="rise mt-8 max-w-2xl text-lg text-graphite sm:text-xl" style="--d: 180ms">
          I own products from the data model to the last screen: APIs, Vue and React front-ends, deployment, and AI
          features such as natural-language search that hold up under real use. I've been tech lead on small teams
          and still write most of the code.
        </p>

        <div class="rise mt-10 flex flex-wrap items-center gap-3" style="--d: 260ms">
          <NuxtLink to="/#work" class="btn btn-solid">See the work</NuxtLink>
          <NuxtLink to="/resume/muhammad-ans-resume.pdf" target="_blank" class="btn btn-line">Download CV</NuxtLink>
          <a href="mailto:ans2003@gmail.com" class="text-link ml-2 inline-flex min-h-11 items-center">ans2003@gmail.com</a>
        </div>
      </div>

      <HeroSystem class="rise hidden lg:block" style="--d: 200ms" />
    </div>

    <div class="rise mt-20" style="--d: 360ms">
      <h2 class="text-[0.95rem] font-semibold">Live in production now</h2>
      <ul class="mt-3 border-t border-ink">
        <li v-for="product in liveProducts" :key="product.name">
          <a
            :href="product.url"
            target="_blank"
            rel="noopener"
            class="group grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-b border-rule py-4 sm:grid-cols-[auto_12rem_1fr_auto]"
          >
            <span class="live-dot translate-y-[-2px]" aria-hidden="true" />
            <span class="font-semibold">{{ product.name }}</span>
            <span class="col-start-2 text-graphite sm:col-start-auto">{{ product.what }}</span>
            <span class="col-start-2 inline-flex items-center gap-1 text-accent group-hover:underline sm:col-start-auto">
              {{ product.host }}
              <UIcon name="i-heroicons-arrow-up-right" class="h-4 w-4" />
            </span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
