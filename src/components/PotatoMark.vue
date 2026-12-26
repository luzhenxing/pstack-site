<script setup lang="ts">
withDefaults(defineProps<{ size?: number }>(), { size: 34 })
</script>

<template>
  <svg
    class="potato-mark"
    :width="size"
    :height="size"
    viewBox="0 0 64 64"
    role="img"
    aria-label="pstack 土豆标记"
  >
    <rect width="64" height="64" rx="15" fill="#1C1A16" />
    <path
      d="M18 22c6-8 20-9 27-2 6 6 5 17-2 22-7 5-18 4-23-2-4-5-5-12-2-18Z"
      fill="#E3B57A"
    />
    <path
      d="M25 24c4-2 8-2 12 1M22 34c3 3 8 5 13 4"
      stroke="#1C1A16"
      stroke-width="2.4"
      stroke-linecap="round"
      fill="none"
    />
    <circle cx="28" cy="29" r="1.7" fill="#1C1A16" />
    <circle cx="37" cy="27" r="1.4" fill="#1C1A16" />
    <circle cx="34" cy="35" r="1.4" fill="#1C1A16" />
    <path d="M46 16l3 4M50 22l4-1" stroke="#E2582A" stroke-width="2.6" stroke-linecap="round" />
  </svg>
</template>
