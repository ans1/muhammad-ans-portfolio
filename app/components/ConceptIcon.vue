<script setup lang="ts">
// Hand-drawn icons for skills that have no logo. One style: 24px grid, 1.5px
// round strokes, currentColor, so they sit next to the brand logos without clashing.
const icons: Record<string, string> = {
  api: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
  orm: '<rect x="3" y="4" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/><path d="M6.5 10v4.5a2 2 0 0 0 2 2H14"/>',
  token: '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>',
  roles: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6 1.6 0 3 .6 4.1 1.6"/><path d="M15 18l2 2 4-4.5"/>',
  queue: '<rect x="3" y="4.5" width="12" height="3.5" rx="1"/><rect x="3" y="10.25" width="12" height="3.5" rx="1"/><rect x="3" y="16" width="12" height="3.5" rx="1"/><path d="M19.5 5v14M17.5 17l2 2 2-2"/>',
  tenants: '<path d="M2 20h20M4 20V9l5-3v14M9 20V4l6 3v13M15 20v-9l5 1.5V20"/>',
  rtl: '<path d="M21 6H9M21 11h-8M21 16H6M8.5 13L5.5 16l3 3"/>',
  failover: '<path d="M3 8h6M11 6l3 3M14 6l-3 3M6 8v5a3 3 0 0 0 3 3h11M17 13l3 3-3 3"/>',
  json: '<path d="M8 4H7a2 2 0 0 0-2 2v3.5L3.5 12 5 14.5V18a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v3.5l1.5 2.5-1.5 2.5V18a2 2 0 0 1-2 2h-1"/>',
  vector: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.3 15.3L21 21"/><circle cx="8.3" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="12.6" cy="8.4" r="1" fill="currentColor" stroke="none"/><circle cx="10.6" cy="12.8" r="1" fill="currentColor" stroke="none"/>',
  vision: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  agent: '<path d="M5 4l6.2 15 2.1-6.4 6.4-2.1z"/><path d="M18.5 2.5v4M16.5 4.5h4"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M12 9v6M10.5 9h3M10.5 15h3"/>',
  gauge: '<path d="M4.3 17.5a8.5 8.5 0 1 1 15.4 0"/><path d="M12 14.5l3.6-4.6"/><circle cx="12" cy="14.5" r="1.3" fill="currentColor" stroke="none"/>',
  swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>'
}

defineProps<{ name: string }>()
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="icons[name]"
  />
</template>
