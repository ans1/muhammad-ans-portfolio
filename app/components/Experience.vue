<script setup lang="ts">
const experiences = [
  {
    title: 'Independent Full-Stack Developer (Contract)',
    company: 'Independent, remote',
    date: 'Feb 2024 – Present',
    description: 'Delivering end-to-end Laravel and Vue/Nuxt systems for clients on contract. Tech lead on a four-person team building a collaborative web GIS platform, worked across the HR and finance modules of MyOffice, a multi-tenant back-office platform for Maldives government offices (Australian client), and co-led its ground-up rewrite onto Vue 3, built Agilestsol EV — a live quote-to-invoice platform for an EV-charger retailer — and independently designed and built Safareva, a multi-vertical travel marketplace with AI search and AI agents that create listings.',
    technologies: ['Laravel', 'Nuxt 4', 'Vue 3', 'Inertia.js', 'AI SDK']
  },
  {
    title: 'Senior Full-Stack Developer',
    company: 'Crewlogix Technologies',
    date: 'Jan 2023 – Feb 2024',
    description: 'Led end-to-end full-stack delivery of Laravel applications, designing and maintaining REST APIs consumed by web and mobile clients. Built user-facing features with Nuxt.js/Vue.js, keeping releases stable through task planning, code reviews, and team mentoring.',
    technologies: ['Laravel', 'Nuxt.js', 'Vue.js', 'REST APIs']
  },
  {
    title: 'Senior Full-Stack Developer',
    company: 'TechNation',
    date: 'Feb 2020 – Feb 2023',
    description: 'Built and maintained Laravel web services and core business logic for multiple client-facing applications. Delivered responsive front-ends with Nuxt.js/Vue.js, collaborating directly with stakeholders from requirements through production release.',
    technologies: ['Laravel', 'Nuxt.js', 'Vue.js', 'MySQL']
  },
  {
    title: 'Freelance Full-Stack Developer',
    company: 'Independent',
    date: 'Jun 2017 – Feb 2020',
    description: 'Delivered end-to-end web projects for independent clients, building Laravel back-ends and Vue.js front-ends across e-commerce, service, and content platforms. Managed the full project lifecycle for multiple concurrent client engagements.',
    technologies: ['Laravel', 'Vue.js', 'PHP', 'MySQL']
  },
  {
    title: 'Senior Web Developer',
    company: 'FaveThemes',
    date: 'Nov 2015 – Jun 2017',
    description: 'Developed and enhanced ThemeForest real-estate themes (Houzez, Homey) with a focus on WordPress and front-end engineering. Built reusable UI components adopted across multiple premium theme releases.',
    technologies: ['WordPress', 'PHP', 'JavaScript', 'SCSS']
  },
  {
    title: 'Web Developer',
    company: 'Emenac Inc.',
    date: 'Jun 2014 – Aug 2015',
    description: 'Implemented custom CMS features and e-booking flows using PHP, MySQL, and JavaScript. Maintained and enhanced travel websites with a focus on reliability and performance.',
    technologies: ['PHP', 'MySQL', 'JavaScript']
  }
]
</script>

<template>
  <section id="experience" class="border-t border-rule bg-band">
    <div class="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div class="ledger">
        <div class="ledger-title">
          <h2>Experience</h2>
          <p class="mt-3 text-base font-normal tracking-normal text-graphite">2014 to today</p>
        </div>

        <ol class="border-t border-ink">
          <li
            v-for="exp in experiences"
            :key="exp.date"
            class="grid gap-x-10 gap-y-2 border-b border-rule py-8 md:grid-cols-[11rem_1fr]"
          >
            <p class="text-[0.95rem] text-graphite">{{ exp.date }}</p>
            <div>
              <h3 class="text-lg font-bold leading-snug">{{ exp.title }}</h3>
              <p class="font-semibold text-accent">{{ exp.company }}</p>
              <p class="mt-3 max-w-[68ch] text-graphite">{{ exp.description }}</p>
              <p class="mt-3 text-[0.9rem]">{{ exp.technologies.join(', ') }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
