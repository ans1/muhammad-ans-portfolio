<script setup lang="ts">
// `logo` is an official brand mark (Simple Icons); `icon` is one of our own in ConceptIcon.
const groups = [
  {
    title: 'Back end',
    items: [
      { name: 'PHP 8', logo: 'i-simple-icons-php' },
      { name: 'Laravel', logo: 'i-simple-icons-laravel' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'Eloquent', icon: 'orm' },
      { name: 'MySQL', logo: 'i-simple-icons-mysql' },
      { name: 'PostgreSQL', logo: 'i-simple-icons-postgresql' },
      { name: 'Sanctum', icon: 'token' },
      { name: 'Spatie Permissions', icon: 'roles' },
      { name: 'Queues and scheduling', icon: 'queue' },
      { name: 'Multi-tenancy and RBAC', icon: 'tenants' }
    ]
  },
  {
    title: 'Front end',
    items: [
      { name: 'Nuxt 4', logo: 'i-simple-icons-nuxt' },
      { name: 'Vue 3', logo: 'i-simple-icons-vuedotjs' },
      { name: 'React', logo: 'i-simple-icons-react' },
      { name: 'Nuxt UI', logo: 'i-simple-icons-nuxt' },
      { name: 'Inertia.js', logo: 'i-simple-icons-inertia' },
      { name: 'Pinia', logo: 'i-simple-icons-pinia' },
      { name: 'Tailwind CSS', logo: 'i-simple-icons-tailwindcss' },
      { name: 'SCSS', logo: 'i-simple-icons-sass' },
      { name: 'OpenLayers', logo: 'i-simple-icons-openlayers' },
      { name: 'Arabic and English, RTL', icon: 'rtl' }
    ]
  },
  {
    title: 'AI in production',
    items: [
      { name: 'Laravel AI SDK', logo: 'i-simple-icons-laravel' },
      { name: 'Gemini and Groq with failover', icon: 'failover' },
      { name: 'Structured JSON output', icon: 'json' },
      { name: 'Embeddings and pgvector search', icon: 'vector' },
      { name: 'Vision and image moderation', icon: 'vision' },
      { name: 'AI agents with browser automation', icon: 'agent' },
      { name: 'Prompt-injection hardening', icon: 'shield' },
      { name: 'Caching, rate limits, cost control', icon: 'gauge' }
    ]
  },
  {
    title: 'Servers and delivery',
    items: [
      { name: 'Ubuntu VPS', logo: 'i-simple-icons-ubuntu' },
      { name: 'Apache and PHP-FPM', logo: 'i-simple-icons-apache' },
      { name: 'Nginx', logo: 'i-simple-icons-nginx' },
      { name: 'PM2 for Nuxt SSR', logo: 'i-simple-icons-pm2' },
      { name: 'Zero-downtime deploys', icon: 'swap' },
      { name: 'Docker', logo: 'i-simple-icons-docker' },
      { name: 'GitHub Actions', logo: 'i-simple-icons-githubactions' },
      { name: 'Git and code review', logo: 'i-simple-icons-git' }
    ]
  }
]
</script>

<template>
  <section id="skills" class="border-t border-rule">
    <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div class="ledger">
        <h2 class="ledger-title">Skills</h2>

        <div class="grid gap-x-12 gap-y-12 sm:grid-cols-2">
          <div v-for="group in groups" :key="group.title" class="border-t border-ink pt-5">
            <h3 class="font-bold">{{ group.title }}</h3>
            <ul class="mt-4 space-y-2.5">
              <li v-for="item in group.items" :key="item.name" class="flex items-center gap-3">
                <UIcon v-if="item.logo" :name="item.logo" class="h-[18px] w-[18px] shrink-0 text-ink" />
                <ConceptIcon v-else :name="item.icon!" class="h-5 w-5 shrink-0 text-ink" />
                <span class="text-graphite">{{ item.name }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
