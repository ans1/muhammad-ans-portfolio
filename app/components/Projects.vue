<script setup lang="ts">
const config = useRuntimeConfig()
const base = (config.app.baseURL || '/').replace(/\/$/, '')
const asset = (path: string) => `${base}${path}`

const projects = [
  {
    title: 'Safareva',
    role: 'Solo build: product, design and full stack',
    period: '2026 – present',
    description: 'A travel marketplace where agencies list packages and travellers compare and enquire. I built it alone, from market research and UX design to production: a Laravel REST API with an admin panel, and a Nuxt 4 SSR storefront with agency dashboards and multi-currency pricing. Each vertical, such as Pilgrimage or Tours, has its own theme, navigation and categories, and a new one launches from the admin with no code change.',
    highlights: [
      'Natural-language search turns "7-day Umrah in Ramadan for a family" into catalogue filters. pgvector retrieval keeps the prompt the same size as the catalogue grows.',
      'An AI listing builder turns pasted supplier text into a structured package, with a confidence score for each field.',
      'A vision check confirms in one call that each uploaded photo is safe and matches its vertical.',
      'AI agents onboard an agency and turn a flyer image or pasted text into a complete package. The agent asks for what is missing, writes the title, slug and description to Safareva’s SEO and trust rules, waits for approval, then fills in the dashboard in the browser.',
      'Gemini with Groq failover. Prompts are hardened against injection, cost is capped with caching, rate limits and timeouts, and search falls back to keywords if the AI is down.'
    ],
    tags: ['Laravel', 'Nuxt 4', 'Nuxt UI', 'Laravel AI SDK', 'Gemini and Groq', 'PostgreSQL', 'pgvector'],
    image: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    images: [
      asset('/images/projects/safareva/01-umrah-listing.webp'),
      asset('/images/projects/safareva/02-hajj-listing.webp'),
      asset('/images/projects/safareva/03-package-detail.webp'),
      asset('/images/projects/safareva/04-agencies.webp'),
      asset('/images/projects/safareva/ai-assist-magic-fill.png')
    ],
    captions: [
      'Umrah listing: price and duration range, filter bar and package cards.',
      'Hajj listing in the Pilgrimage vertical.',
      'Package page with the agency card, WhatsApp and enquiry.',
      'Agency directory. Every agency is checked before it is listed.',
      'AI Assist in the package builder. Magic Fill turns pasted WhatsApp, Word or email text into a structured package; AI Generate drafts one from a short brief.'
    ],
    links: { demo: 'https://safareva.com/', repo: '' }
  },
  {
    title: 'UQU Journals System',
    role: 'Full-stack developer',
    period: '2023 – 2024',
    description: 'A full-stack journal article publishing tool for Umm Al-Qura University. Built the Laravel API that parses uploaded Word documents (PHPWord/Pandoc) into structured sections and compiles content into PDFs via a custom LaTeX pipeline, plus the Vue 3 / CKEditor front-end with Arabic/English RTL support.',
    tags: ['Laravel', 'Vue 3', 'CKEditor 5', 'PHPWord', 'Pandoc', 'LaTeX'],
    image: 'bg-gradient-to-br from-emerald-500 to-teal-500',
    images: [],
    links: { demo: 'https://production.uqujournalsys.org/', repo: '' }
  },
  {
    title: 'Agilestsol EV',
    role: 'Client project, full-stack build',
    period: '2026',
    description: 'Sales site and back office for a Lahore EV-charger retailer and installer. Customers build an itemised quotation online, choosing chargers, installation and cable runs, then download it as a branded PDF with a private share link and no account needed. Behind it, a team workspace turns quotes into invoices, with document numbering, edit history, archiving, payment settings and email delivery. Also built the product range, the installation video gallery and the SEO pages. Written in lightweight PHP with no framework, plus a CI-verified demo environment.',
    tags: ['PHP 8', 'SQLite', 'Dompdf', 'GitHub Actions'],
    image: 'bg-gradient-to-br from-indigo-500 to-violet-600',
    images: [],
    links: { demo: 'https://ev.agilestsol.com/', repo: '' }
  },
  {
    title: 'Agilestsol Tools',
    role: 'Client project, full build',
    period: '2026',
    description: '35 free image, PDF, text and developer tools that run entirely in the browser, so files never leave the user’s device. Includes merge, split, sign, watermark, compress and password-protect for PDFs, HEIC to JPG, and an AI background remover that runs a U2Net model in a Web Worker. Static pages are built from one catalogue for SEO, and each release is checked and deployed atomically with rollback.',
    tags: ['JavaScript', 'Web Workers', 'pdf-lib', 'ONNX Runtime Web', 'Python'],
    image: 'bg-gradient-to-br from-indigo-500 to-violet-600',
    images: [],
    links: { demo: 'https://agilestsol.com/tools/', repo: '' }
  },
  {
    title: 'GIS Cloud',
    role: 'Tech lead, team of four',
    period: '2024 – 2025',
    description: 'A collaborative web GIS platform where teams upload, style, edit and share geospatial data straight in the browser. Designed the database and data model for map shapes: a layer metadata table plus a shapes table created per uploaded layer, with its columns derived from that shapefile\'s own attributes — so any shapefile imports without a fixed schema, and removing a layer cleans up its data with it. Built the import path that turns an uploaded shapefile into stored map features, the rendering path that draws those layers on an OpenLayers map with per-layer colour and opacity, and full create, edit and delete of individual shapes on the map. Also built the layer-sharing model and a modules-and-roles permission system. As tech lead on a four-person team, wrote the bulk of the codebase and reviewed the rest through pull requests.',
    tags: ['Laravel', 'Inertia.js', 'Vue 3', 'OpenLayers', 'MySQL spatial'],
    image: 'bg-gradient-to-br from-lime-500 to-emerald-600',
    images: [],
    liveRestricted: true,
    links: { demo: '', repo: '' }
  },
  {
    title: 'MyOffice',
    role: 'Core developer, then co-lead on the rewrite. Australian client, Maldives government',
    period: '2024 – 2025',
    description: 'A multi-tenant back-office platform built for an Australian software company and used by Maldives government offices and schools. One Laravel codebase runs several organisations, each with its own modules, branding and permissions. I worked across the HR and finance modules: employee records, a safe-deposit-box register with transaction reports, and petty-cash tracking with printable reports. I also built the modules-and-roles permission layer and single sign-on with eFaas, the Maldives national digital ID. Later I co-led the ground-up rewrite onto Vue 3, building an in-house library of 40+ Radix-based UI components and adding a Gmail-integrated support desk and team-based tenancy.',
    tags: ['Laravel', 'Inertia.js', 'Vue 3', 'Radix Vue', 'Tailwind CSS', 'eFaas SSO'],
    image: 'bg-gradient-to-br from-slate-500 to-gray-700',
    images: [],
    liveRestricted: true,
    links: { demo: '', repo: '' }
  },
  {
    title: 'Kargenic',
    role: 'Back-end developer & team lead',
    period: '2022 – 2023',
    description: 'Back-end development and team leadership on a Laravel-based platform, owning core business logic and coordinating delivery across the development team.',
    tags: ['Laravel', 'MySQL'],
    image: 'bg-gradient-to-br from-purple-500 to-pink-500',
    images: [],
    links: { demo: 'https://kargenic.com/', repo: '' }
  },
  {
    title: 'Houzez',
    role: 'Front-end developer',
    period: '2015 – 2017',
    description: 'A best-selling ThemeForest real-estate WordPress theme. Built the entire front-end from the ground up — templates, listings, agent/agency profiles, search & filters, and responsive UI — as the front-end developer on the theme.',
    tags: ['WordPress', 'PHP', 'JavaScript', 'SCSS'],
    image: 'bg-gradient-to-br from-orange-500 to-amber-500',
    images: [],
    links: { demo: 'https://themeforest.net/item/houzez-real-estate-wordpress-theme/15752549', repo: '' }
  }
]

// Safareva leads with screenshots; the rest are written up below it.
const [featured, ...others] = projects
const galleryOpen = ref(false)
const galleryProject = ref<(typeof projects)[number] | null>(null)

function openGallery () {
  galleryProject.value = featured
  galleryOpen.value = true
}
</script>

<template>
  <section id="work" class="border-t border-rule">
    <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div class="ledger">
        <h2 class="ledger-title">Selected work</h2>

        <div>
          <article v-if="featured">
            <button
              type="button"
              class="group relative block w-full overflow-hidden rounded-xl border border-rule bg-band"
              :aria-label="`Open ${featured.images.length} screenshots of ${featured.title}`"
              @click="openGallery"
            >
              <img
                :src="featured.images[0]"
                :alt="`${featured.title} home page`"
                class="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
              >
              <span class="absolute bottom-4 left-4 rounded-md bg-ink px-3 py-1.5 text-sm font-semibold text-paper">
                View {{ featured.images.length }} screenshots
              </span>
            </button>

            <div class="mt-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <h3 class="text-3xl font-bold tracking-tight">{{ featured.title }}</h3>
              <span class="text-graphite">{{ featured.period }}</span>
            </div>
            <p class="mt-1 font-semibold text-accent">{{ featured.role }}</p>
            <p class="mt-5 max-w-[68ch] text-graphite">{{ featured.description }}</p>
            <h4 class="mt-8 font-bold">AI in production</h4>
            <ul class="mt-3 max-w-[68ch] space-y-3 text-graphite">
              <li v-for="item in featured.highlights" :key="item" class="border-l-2 border-accent pl-4">{{ item }}</li>
            </ul>
            <p class="mt-5 text-[0.95rem]"><span class="font-semibold">Stack:</span> {{ featured.tags.join(', ') }}</p>
            <a :href="featured.links.demo" target="_blank" rel="noopener" class="btn btn-line mt-6">
              Visit safareva.com
              <UIcon name="i-heroicons-arrow-up-right" class="h-4 w-4" />
            </a>
          </article>

          <div class="mt-20 grid gap-x-12 gap-y-14 md:grid-cols-2">
            <article v-for="project in others" :key="project.title" class="border-t border-ink pt-6">
              <div class="flex items-baseline justify-between gap-4">
                <h3 class="text-xl font-bold tracking-tight">{{ project.title }}</h3>
                <span class="shrink-0 text-[0.9rem] text-graphite">{{ project.period }}</span>
              </div>
              <p class="mt-1 text-[0.95rem] font-semibold text-accent">{{ project.role }}</p>
              <p class="mt-4 text-[0.97rem] text-graphite">{{ project.description }}</p>
              <p class="mt-4 text-[0.9rem]"><span class="font-semibold">Stack:</span> {{ project.tags.join(', ') }}</p>
              <a
                v-if="project.links.demo"
                :href="project.links.demo"
                target="_blank"
                rel="noopener"
                class="text-link mt-3 inline-flex min-h-11 items-center gap-1"
              >
                Visit live site
                <UIcon name="i-heroicons-arrow-up-right" class="h-4 w-4" />
              </a>
              <p v-else-if="project.liveRestricted" class="mt-3 flex min-h-11 items-center gap-2 text-[0.9rem] text-graphite">
                <UIcon name="i-heroicons-lock-closed" class="h-4 w-4" />
                Private client system. I can walk through it in an interview.
              </p>
            </article>
          </div>
        </div>
      </div>
    </div>

    <ProjectModal v-model:open="galleryOpen" :project="galleryProject" />
  </section>
</template>
