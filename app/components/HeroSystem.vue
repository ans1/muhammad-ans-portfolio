<script setup lang="ts">
// A request's path through a live stack. Lines draw in once, then requests (accent)
// travel down and responses (green) travel back up.
const nodes = [
  { x: 200, y: 44, title: 'Browser', sub: 'any device' },
  { x: 200, y: 144, title: 'Nuxt SSR', sub: 'PM2 · Nginx' },
  { x: 200, y: 244, title: 'Laravel API', sub: 'Sanctum · RBAC' },
  { x: 72, y: 372, title: 'PostgreSQL', sub: 'pgvector' },
  { x: 200, y: 372, title: 'Queue', sub: 'jobs · mail' },
  { x: 328, y: 372, title: 'AI', sub: 'Gemini ⇄ Groq' }
]

const paths = [
  { id: 'p1', d: 'M200 66 V122', dur: 2.6, begin: 0 },
  { id: 'p2', d: 'M200 166 V222', dur: 2.6, begin: 0.7 },
  { id: 'p3', d: 'M200 266 C200 310 72 300 72 350', dur: 3.2, begin: 1.3 },
  { id: 'p4', d: 'M200 266 V350', dur: 3.4, begin: 2.1 },
  { id: 'p5', d: 'M200 266 C200 310 328 300 328 350', dur: 3.6, begin: 1.8 }
]

const motion = ref(false)
onMounted(() => {
  motion.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
</script>

<template>
  <div class="hero-system relative">
    <div class="hero-glow absolute -inset-16" aria-hidden="true" />
    <div class="hero-dots absolute -inset-12" aria-hidden="true" />

    <figure class="relative rounded-2xl border border-rule bg-paper/70 p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_40px_-12px_rgb(0_0_0/0.12)] backdrop-blur-[2px]">
      <figcaption class="flex items-center gap-2 text-[0.8rem] text-soft">
        <span class="live-dot" aria-hidden="true" />
        How a request moves through a live product
      </figcaption>

      <svg viewBox="0 0 400 400" class="mt-3 w-full" role="img" aria-label="Browser to Nuxt SSR to Laravel API, which talks to PostgreSQL, a job queue and AI with failover">
        <g fill="none" stroke="var(--rule)" stroke-width="1.5">
          <path
            v-for="(p, i) in paths"
            :id="p.id"
            :key="p.id"
            :d="p.d"
            pathLength="1"
            class="draw"
            :style="{ '--d': `${300 + i * 140}ms` }"
          />
        </g>

        <template v-if="motion">
          <g v-for="p in paths" :key="`m-${p.id}`">
            <circle r="3.2" fill="var(--accent)" opacity="0">
              <animateMotion :dur="`${p.dur}s`" :begin="`${p.begin + 1.4}s`" repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.45;1" calcMode="linear">
                <mpath :href="`#${p.id}`" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.05;0.4;0.46;1" :dur="`${p.dur}s`" :begin="`${p.begin + 1.4}s`" repeatCount="indefinite" />
            </circle>
            <circle r="3.2" fill="var(--live)" opacity="0">
              <animateMotion :dur="`${p.dur}s`" :begin="`${p.begin + 1.4}s`" repeatCount="indefinite" keyPoints="1;1;0;0" keyTimes="0;0.5;0.95;1" calcMode="linear">
                <mpath :href="`#${p.id}`" />
              </animateMotion>
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.5;0.55;0.92;1" :dur="`${p.dur}s`" :begin="`${p.begin + 1.4}s`" repeatCount="indefinite" />
            </circle>
          </g>
        </template>

        <circle v-if="motion" cx="200" cy="244" r="30" fill="none" stroke="var(--accent)" stroke-width="1.5">
          <animate attributeName="r" values="30;70" dur="2.8s" begin="1.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0" dur="2.8s" begin="1.6s" repeatCount="indefinite" />
        </circle>

        <g
          v-for="(n, i) in nodes"
          :key="n.title"
          class="node"
          :style="{ '--d': `${i * 90}ms` }"
          :transform="`translate(${n.x - 58} ${n.y - 22})`"
        >
          <rect width="116" height="44" rx="10" fill="var(--paper)" stroke="var(--rule)" stroke-width="1.5" />
          <text x="58" y="19" text-anchor="middle" fill="var(--ink)" font-size="13" font-weight="600">{{ n.title }}</text>
          <text x="58" y="34" text-anchor="middle" fill="var(--soft)" font-size="10.5">{{ n.sub }}</text>
        </g>
      </svg>

      <div class="mt-2 flex items-center gap-5 text-[0.8rem] text-soft">
        <span class="inline-flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-accent" />request</span>
        <span class="inline-flex items-center gap-2"><span class="h-2 w-2 rounded-full bg-live" />response</span>
      </div>
    </figure>
  </div>
</template>

<style scoped>
.hero-glow {
  background: radial-gradient(closest-side, color-mix(in srgb, var(--accent) 14%, transparent), transparent);
}

.hero-dots {
  background-image: radial-gradient(var(--rule) 1.2px, transparent 1.2px);
  background-size: 18px 18px;
  mask-image: radial-gradient(closest-side, #000 40%, transparent);
  -webkit-mask-image: radial-gradient(closest-side, #000 40%, transparent);
}

.draw {
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  animation: draw 900ms cubic-bezier(0.65, 0, 0.35, 1) forwards;
  animation-delay: var(--d);
}

@keyframes draw {
  to { stroke-dashoffset: 0; }
}

.node {
  animation: pop 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--d) + 200ms);
}

@keyframes pop {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (prefers-reduced-motion: reduce) {
  .draw { animation: none; stroke-dashoffset: 0; }
  .node { animation: none; }
}
</style>
