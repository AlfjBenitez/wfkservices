<script setup lang="ts">
defineProps<{ name: string }>()
</script>
<template>
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <g v-if="name === 'home'"><path d="M4 15 16 5l12 10v13H4z"/><path d="M12 28V18h8v10"/><path d="M25 4v6M22 7h6"/></g>
    <g v-else-if="name === 'office'"><rect x="6" y="4" width="20" height="24" rx="1"/><path d="M11 9h2m6 0h2m-10 5h2m6 0h2m-10 5h2m6 0h2m-8 9v-5h6v5"/></g>
    <g v-else-if="name === 'deep'"><path d="M8 24 21 11l4 4-13 13H5zM18 8l4-4 6 6-4 4"/><path d="M7 4v8M3 8h8M27 22v7m-3.5-3.5h7"/></g>
    <g v-else><path d="M5 11h22v17H5zM3 11l13-7 13 7M12 28V17h8v11"/><path d="M26 3v6m-3-3h6"/></g>
  </svg>
</template>
